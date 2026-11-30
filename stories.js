/* Community notes live only in memory and disappear when this page is reloaded. */
const storyNotes = [
  {name:'Maya', text:'My kids picked this one. We remember cold mornings.'},
  {name:'Jordan', text:'Paying it forward.'},
  {name:'Anonymous', text:'Paying forward the coat someone gave me years ago.'}
];
const savedStories = new Set(['winter']);
const impactStories = [
  {date:'Dec 17, 2026',title:'Comfortable sleeves',image:'impact-sleeves.jpg',alt:'A child showing the sleeves of a winter coat',quote:'Watch! I can put my arms ALL the way up and my wrists don’t stick out.',description:'A donated coat replaced one that was too small, with room to move.'},
  {date:'Dec 10, 2026',title:'Ready for the cold',image:'impact-cold.jpg',alt:'Children dressed warmly for a winter day',quote:'My mittens match my hat! I’m putting them right here so I don’t lose them.',description:'Donated hats, mittens and scarves covered the smaller winter essentials.'},
  {date:'Dec 3, 2026',title:'The purple coat',image:'impact-purple.jpg',alt:'A child choosing a purple winter coat',quote:'I picked the purple coat. Look, it has pockets INSIDE!',description:'Families chose from donated coats, so this child picked their favourite colour.'}
];
const escapeStory = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let storyPlaybackTimer;
const storyAudio=new Audio('assets/Winter01.mp3');
storyAudio.preload='metadata';
let storyAudioContext, storyAnalyser, storyAudioData, storyWaveFrame, storyPlayRequest=0;
const storyAudioDurations=new Map();
const storyMetadataLoads=new Set();
function storyAudioFile(index){return location.hash.startsWith('#summer-story')?'assets/Summer0'+(index+1)+'.mp3':'assets/Winter0'+(index+1)+'.mp3';}
function currentAudioStories(){return location.hash.startsWith('#summer-story')?summerStories:impactStories;}
function storyDuration(index=0){const file=storyAudioFile(index);return storyAudio.src.endsWith('/'+file)&&Number.isFinite(storyAudio.duration)?storyAudio.duration:(storyAudioDurations.get(file)||0);}
function loadStoryDurations(){for(let index=0;index<3;index++){const file=storyAudioFile(index);if(storyMetadataLoads.has(file))continue;storyMetadataLoads.add(file);const audio=new Audio();audio.preload='metadata';audio.addEventListener('loadedmetadata',()=>{if(Number.isFinite(audio.duration))storyAudioDurations.set(file,audio.duration);updateStoryPlayback();audio.removeAttribute('src');audio.load();},{once:true});audio.src=file;}}

function storyTime(value){const seconds=Math.max(0,Math.ceil(value));return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');}
function animateStoryWave(){
  cancelAnimationFrame(storyWaveFrame);
  if(!storyAnalyser||storyAudio.paused)return;
  storyAnalyser.getByteFrequencyData(storyAudioData);
  document.querySelectorAll('[data-impact-card="'+storyPlayback.index+'"] .impact-wave i').forEach((bar,i)=>{
    const sample=storyAudioData[Math.floor(i*storyAudioData.length/40)];
    bar.style.height=(4+sample/255*30)+'px';
  });
  storyWaveFrame=requestAnimationFrame(animateStoryWave);
}
async function prepareStoryAudio(){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(Context&&!storyAudioContext&&location.protocol!=='file:'){
    storyAudioContext=new Context();storyAnalyser=storyAudioContext.createAnalyser();storyAnalyser.fftSize=256;
    const source=storyAudioContext.createMediaElementSource(storyAudio);source.connect(storyAnalyser);storyAnalyser.connect(storyAudioContext.destination);
    storyAudioData=new Uint8Array(storyAnalyser.frequencyBinCount);
  }
  if(storyAudioContext?.state==='suspended')await storyAudioContext.resume();
}
function syncStoryAudio(){storyPlayback.elapsed=storyAudio.currentTime;storyPlayback.playing=!storyAudio.paused;updateStoryPlayback();}
storyAudio.addEventListener('loadedmetadata',()=>{if(Number.isFinite(storyAudio.duration))storyAudioDurations.set(new URL(storyAudio.src).pathname.split('/').slice(-2).join('/'),storyAudio.duration);updateStoryPlayback();});
storyAudio.addEventListener('timeupdate',syncStoryAudio);
storyAudio.addEventListener('play',()=>{syncStoryAudio();animateStoryWave();});
storyAudio.addEventListener('pause',()=>{cancelAnimationFrame(storyWaveFrame);syncStoryAudio();});
storyAudio.addEventListener('ended',syncStoryAudio);
storyAudio.addEventListener('error',()=>{storyPlayback.playing=false;updateStoryPlayback();document.querySelector('[data-impact-card="'+storyPlayback.index+'"] .impact-bottom small')?.replaceChildren('Audio unavailable. Please try again.');});
let storyPlayback = {index:-1,elapsed:0,playing:false};
function storyStar(saved, nfc=false) {
  return `<svg width="23" height="23" viewBox="0 0 24 24" fill="${saved?'#e7b33e':'none'}" stroke="${saved?'#bd8c21':'#8c8477'}" stroke-width="1.7" aria-hidden="true"><path d="m12 2.7 2.8 5.7 6.3.9-4.5 4.4 1 6.3-5.6-3-5.6 3 1-6.3L2 9.3l6.3-.9Z"/></svg>${nfc?'<small>NFC</small>':''}`;
}
function communityStoryCard(key) {
  const data=projectData[key], complete=key==='fall';
  const link=key==='winter'?'href="#impact/winter"':`href="#community" data-project-preview="${key}"`;
  return `<article class="project-card community-card"><div class="community-photo"><a ${link}><img class="project-photo" src="assets/${data.image}" alt="${data.alt}"></a><button class="story-save" data-save-story="${key}" aria-label="${savedStories.has(key)?'Unsave':'Save'} ${data.title}" aria-pressed="${savedStories.has(key)}">${storyStar(savedStories.has(key),key==='winter')}</button></div><div class="project-card-content">${complete?'<span class="project-status finished">✓ Completed</span>':statusPill(data)}<h2><a ${link}>${complete?'Back-to-school kits for 64 kids':data.title}</a></h2><div class="compact-progress"><div class="progress-track" role="progressbar" aria-label="Project progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${complete?100:data.progress}"><span style="width:${complete?100:data.progress}%"></span></div><span>${complete?100:data.progress}%</span></div><div class="project-card-footer"><span>${complete?'100% · All stories read':key==='winter'?'73% · 1 new story':'30% · Explore the stories'}</span><a ${link}>${complete?'Read again':'Read stories'} ${uiIcon('arrow',16)}</a></div></div></article>`;
}
function communityPage() {
  return `<div class="mobile-app stories-app"><main id="main" tabindex="-1" class="app-scroll community-scroll"><header><h1>Stories you’re<br>part of.</h1></header><section aria-label="Open projects">${communityStoryCard('winter')}${communityStoryCard('games')}</section><hr class="community-divider"><section aria-label="Completed projects">${communityStoryCard('fall')}</section></main>${bottomNavigation('winter','stories')}</div>`;
}
function storyNotesMarkup() {
  return currentProjectNotes().map(note=>`<article class="donor-note"><span class="donor-avatar" aria-hidden="true">${note.name==='Anonymous'?'?':escapeStory(note.name[0])}</span><div><blockquote>“${escapeStory(note.text)}”</blockquote><p>${escapeStory(note.name)}</p></div></article>`).join('');
}
function storyPlaybackIcon(playing=false){return playing?'<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="2" height="10" rx=".7"/><rect x="10" y="3" width="2" height="10" rx=".7"/></svg>':'<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5 2.8 13 8l-8 5.2Z"/></svg>';}
function impactStoryMarkup(story,index) {
  return `<article class="impact-entry"><div class="impact-date">${story.date}${index===0?'<span>New update</span>':''}</div><img class="impact-photo" src="assets/${story.image}" alt="${story.alt}"><div class="impact-copy" data-impact-card="${index}"><h3>${story.title}</h3><blockquote>“${story.quote}”</blockquote><p class="impact-attribution">— In a child’s words</p><p class="impact-description">${story.description}</p><div class="impact-audio"><button type="button" data-story-play="${index}" aria-label="Preview playback: ${story.title}" aria-pressed="false">${storyPlaybackIcon()}</button><span class="impact-wave" aria-hidden="true">${[9,16,12,21,14,25,17,12,22,16,26,12,19,15,23,12,18,9,15,7].map((h,i)=>`<i style="height:${h}px;--wave-duration:${430+(i*137)%520}ms;--wave-delay:-${i*97}ms"></i>`).join('')}</span><time class="idle-duration">${storyDuration(index)?storyTime(storyDuration(index)):'—:—'}</time></div><div class="impact-seek-row" hidden><input type="range" min="0" max="30" step="0.1" value="0" data-story-seek="${index}" aria-label="Playback position: ${story.title}"><time data-story-time="${index}">0:30</time></div><div class="impact-bottom"><small>Voice note</small><button type="button" data-read-impact="${index}">Read more →</button></div></div></article>`;
}
function storyDetailPage(notes=false) {
  const existing=projectDetailPage();
  const shared=existing.slice(existing.indexOf('<header class="project-hero">'),existing.indexOf('<div class="detail-donate">')).replace('href="#projects/winter" aria-label="Back to winter projects"','href="#community" aria-label="Back to community stories"').replace('</header>',`<span class="story-save hero-saved" aria-label="Saved to NFC coin">${storyStar(true,true)}</span></header>`);
  return `<div class="mobile-app detail-app stories-app"><main id="main" tabindex="-1" class="app-scroll detail-scroll">${shared.slice(0,-10)+'<button class="button orange story-donate-button" type="button" data-donate>Donate to this project</button></section>'}<nav class="story-tabs" aria-label="Project stories"><a href="#impact/winter" ${notes?'':'aria-current="page"'}>What your gift did</a><a href="#community-notes/winter" ${notes?'aria-current="page"':''}>Why neighbours gave</a></nav>${notes?`<section class="donor-panel"><p class="story-eyebrow">FROM OTHER DONORS</p><h2>Why neighbours gave</h2><form class="note-composer"><label for="community-message">Leave a note for the community</label><textarea id="community-message" name="message" placeholder="Share why this project matters to you…" maxlength="1000" required></textarea><label class="anonymous-option"><input type="checkbox" name="anonymous">Post anonymously</label><button class="button orange" type="submit">Post</button><p class="note-feedback" role="status" aria-live="polite"></p></form><div class="donor-note-list">${storyNotesMarkup()}</div></section>`:`<section class="impact-panel"><p class="story-eyebrow">WHAT YOUR GIFT HAS DONE</p><h2>Stories from families</h2><div class="impact-timeline">${impactStories.map(impactStoryMarkup).join('')}</div></section>`}</main>${bottomNavigation('winter','stories')}</div>`;
}
function updateStoryPlayback() {
  document.querySelectorAll('[data-story-play]').forEach(button=>{
    const index=Number(button.dataset.storyPlay), active=storyPlayback.index===index&&storyAudio.src.endsWith('/'+storyAudioFile(index)), playing=active&&storyPlayback.playing;
    button.innerHTML=storyPlaybackIcon(playing);
    button.setAttribute('aria-pressed',String(playing));
    button.setAttribute('aria-label',`${playing?'Pause':'Preview playback'}: ${currentAudioStories()[index].title}`);
    const card=document.querySelector(`[data-impact-card="${index}"]`);
    card.classList.toggle('is-playing',playing);
    card.classList.toggle('live-wave',!!storyAnalyser);
    card.classList.toggle('has-playback',active);
    card.querySelector('.impact-seek-row').hidden=!active;
    const seek=card.querySelector('[data-story-seek]');
    const duration=storyDuration(index);
    seek.max=duration||0;
    seek.disabled=!duration;
    seek.value=active?storyPlayback.elapsed:0;
    card.querySelector('.idle-duration').textContent=duration?storyTime(duration):'—:—';
    seek.style.setProperty('--progress',`${(duration?Number(seek.value)/duration*100:0)}%`);
    seek.setAttribute('aria-valuetext',`${Math.floor(Number(seek.value))} of ${Math.floor(duration)} seconds`);
    card.querySelectorAll('.impact-wave i').forEach((bar,i)=>bar.classList.toggle('played',active&&i<6));
    const remaining=active?Math.max(0,duration-storyPlayback.elapsed):duration;
    card.querySelector('[data-story-time]').textContent=duration?storyTime(remaining):'—:—';
  });
}
async function startStoryPlayback(index) {
  const request=++storyPlayRequest;
  const file=storyAudioFile(index),sameSource=storyAudio.src.endsWith('/'+file);
  if(sameSource&&storyPlayback.index===index&&!storyAudio.paused){storyAudio.pause();return;}
  if(!sameSource||storyPlayback.index!==index){storyAudio.pause();storyPlayback={index,elapsed:0,playing:false};if(!sameSource){storyAudio.src=file;storyAudio.load();}else storyAudio.currentTime=0;}
  else if(storyAudio.ended)storyAudio.currentTime=0;
  try{await prepareStoryAudio();if(request!==storyPlayRequest)return;await storyAudio.play();if(request!==storyPlayRequest)storyAudio.pause();}
  catch(error){if(request!==storyPlayRequest)return;storyPlayback.playing=false;updateStoryPlayback();document.querySelector('[data-impact-card="'+index+'"] .impact-bottom small')?.replaceChildren('Tap play to try again.');}
}
function cleanupStories(){storyPlayRequest++;storyAudio.pause();cancelAnimationFrame(storyWaveFrame);storyPlayback.playing=false;}
function initStoriesInteractions(route,option) {
  document.querySelectorAll('[data-save-story]').forEach(button=>button.addEventListener('click',()=>{
    const key=button.dataset.saveStory;if(key==='summer'){openNfcProjectDialog(button);return;}if(savedStories.has(key))savedStories.delete(key);else savedStories.add(key);
    button.innerHTML=storyStar(savedStories.has(key),key==='winter');button.setAttribute('aria-pressed',String(savedStories.has(key)));button.setAttribute('aria-label',`${savedStories.has(key)?'Unsave':'Save'} ${projectData[key].title}`);
  }));
  document.querySelector('.note-composer')?.addEventListener('submit',event=>{
    event.preventDefault();const form=event.currentTarget, field=form.elements.message, text=field.value.trim();
    if(!text){field.setCustomValidity('Please write a note before posting.');field.reportValidity();return;}
    currentProjectNotes().unshift({name:form.elements.anonymous.checked?'Anonymous':'You',text});
    document.querySelector('.donor-note-list').innerHTML=storyNotesMarkup();form.reset();form.querySelector('.note-feedback').textContent='Your note has been posted.';
  });
  document.querySelector('#community-message')?.addEventListener('input',event=>event.target.setCustomValidity(''));
  document.querySelectorAll('[data-story-play]').forEach(button=>button.addEventListener('click',()=>startStoryPlayback(Number(button.dataset.storyPlay))));
  document.querySelectorAll('[data-story-seek]').forEach(seek=>seek.addEventListener('input',()=>{
    storyAudio.currentTime=Number(seek.value);
    storyPlayback.elapsed=storyAudio.currentTime;
    updateStoryPlayback();
  }));
  document.querySelectorAll('[data-read-impact]').forEach(button=>button.addEventListener('click',()=>{
    const story=impactStories[Number(button.dataset.readImpact)],dialog=document.querySelector('#preview-end');
    dialog.innerHTML=`<h2 id="end-heading">${story.title}</h2><img class="dialog-project-photo" src="assets/${story.image}" alt="${story.alt}"><blockquote>“${story.quote}”</blockquote><p>— In a child’s words</p>${winterFullStories[Number(button.dataset.readImpact)].map(text=>`<p>${escapeStory(text)}</p>`).join('')}<form method="dialog"><button class="button orange">Close</button></form>`;dialog.showModal();
  }));
  document.querySelector('[data-summer-notes]')?.addEventListener('click',()=>{location.hash='summer-story/notes';});
  document.querySelector('[data-winter-mode]')?.addEventListener('click',()=>{setGivingSeasonMode('winter');location.hash='impact/winter';});
  if(route==='impact'){
    const status=document.querySelector('.hero-status');
    if(status)status.innerHTML='<a class="project-status open" href="#completed/winter" aria-label="Open completed winter project"><i aria-hidden="true"></i>Open now</a>';
  }
  if(route==='impact'||route==='completed'||route==='summer-story'){loadStoryDurations();updateStoryPlayback();if(option==='playing'){storyPlayback.index=0;updateStoryPlayback();}}
}



function completedCommunityCard(key){
  const data=projectData[key],open=key==='summer';
  const title=key==='fall'?'Back-to-school kits for 64 kids':data.title;
  const target=key==='winter'?'href="#completed/winter"':open?'href="#summer-story"':'href="#community/completed" data-project-preview="'+key+'"';
  return '<article class="project-card community-card"><div class="community-photo"><a '+target+'><img class="project-photo" src="assets/'+data.image+'" alt="'+data.alt+'"></a><button class="story-save" data-save-story="'+key+'" aria-label="'+(savedStories.has(key)?'Unsave':'Save')+' '+title+'" aria-pressed="'+savedStories.has(key)+'">'+storyStar(savedStories.has(key),key===(linkedNfcProject))+'</button></div><div class="project-card-content"><p class="completed-season">'+(open?'Summer · Open now':(key==='fall'?'Fall':'Winter')+' · Completed')+'</p><h2><a '+target+'>'+title+'</a></h2><div class="progress-track" role="progressbar" aria-label="Project progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+(open?10:100)+'"><span style="width:'+(open?10:100)+'%"></span></div><div class="project-card-footer"><span>'+(open?'10% · New stories to come':'100% · All stories read')+'</span><a '+target+'>'+(open?'Read stories':'Read again')+' '+uiIcon('arrow',16)+'</a></div></div></article>';
}
function completedCommunityPage(){
  return '<div class="mobile-app stories-app q2-app"><main id="main" tabindex="-1" class="app-scroll community-scroll"><header><h1>Stories you’re<br>part of.</h1></header><section aria-label="Open projects">'+completedCommunityCard('summer')+'</section><hr class="community-divider"><section aria-label="Completed projects">'+['winter','games','fall'].map(completedCommunityCard).join('')+'</section></main>'+bottomNavigation('summer','stories').replace('href="#community"','href="#community/completed"')+'</div>';
}
function completedProjectPage(){
  let page=storyDetailPage(false).replace('<button class="button orange story-donate-button" type="button" data-donate>Donate to this project</button>','');
  page=page.replace('class="mobile-app detail-app stories-app"','class="mobile-app detail-app stories-app completed-app"')
    .replace('href="#community" aria-label="Back to community stories"','href="#community/completed" aria-label="Back to community stories"')
    .replace(statusPill(projectData.winter),'<button type="button" class="project-status finished" data-winter-mode aria-label="Finished — return to winter version">✓ Finished</button>')
    .replace(projectData.winter.description,'Coats, boots and hats funded. Thank you.')
    .replace('Raised so far','Goal reached').replace('<strong>73%</strong>','<strong>100%</strong>').replace('aria-valuenow="73"','aria-valuenow="100"').replace('width:73%','width:100%')
    .replace('<strong>64</strong>','<strong>88</strong>').replace('aria-label="64 supporters"','aria-label="88 supporters"').replace('18 days left','Completed');
  const tabsStart=page.indexOf('<nav class="story-tabs"'),tabsEnd=page.indexOf('</nav>',tabsStart)+6;
  page=page.slice(0,tabsStart)+'<aside class="project-complete-notice"><h2>This project is complete.<br>Your connection continues.</h2><p>Discover other open projects and link them to your NFC coin.</p><a href="#community/completed">Explore open projects →</a></aside>'+page.slice(tabsEnd);
  page=page.replace('<p class="story-eyebrow">WHAT YOUR GIFT HAS DONE</p><h2>Stories from families</h2>','<h2>What your gift has done</h2><p class="completed-story-caption">Stories from families · shared with permission, names and details changed</p>');
  return page.replace('href="#community">','href="#community/completed">').replace('href="#projects/winter"','href="#projects/summer"');
}

let linkedNfcProject='winter';
const summerProjectNotes=[];
function currentProjectNotes(){return location.hash.startsWith('#summer-story')?summerProjectNotes:storyNotes;}
const summerStories=[
 {date:'Aug 20, 2027',title:'The first float',image:'summer-float.jpg',alt:'A swimming teacher helping a child learn to float',quote:'I was floating! My ears went underwater so I couldn’t hear, but I could see my teacher smiling.',description:'Help with lesson costs meant they learned to float on their own.'},
 {date:'Aug 13, 2027',title:'A skill to share',image:'summer-share.jpg',alt:'A parent and child preparing a swimsuit for another swimming day',quote:'We got to go AGAIN the next day! I put my swimsuit out before I even went to bed.',description:'A swimming pass let a family come back again, with admission covered.'},
 {date:'Aug 6, 2027',title:'A summer worth drawing',image:'summer-drawing.jpg',alt:'A child showing a drawing of summer camp in a classroom',quote:'I drew the waterslide AND our cabin AND my friend. My teacher said I could use the back of the paper too.',description:'Help with the camp fee gave this child a summer story to share at school.'}
];
function summerProjectPage(notes=false){
  let page=storyDetailPage(notes);
  page=page.replace('<span class="story-save hero-saved" aria-label="Saved to NFC coin">'+storyStar(true,true)+'</span>', '<button type="button" class="story-save hero-saved" data-save-story="summer" aria-label="'+(linkedNfcProject==='summer'?'Saved to NFC coin':'Link summer project to your NFC coin')+'" aria-pressed="'+(linkedNfcProject==='summer')+'">'+storyStar(linkedNfcProject==='summer',linkedNfcProject==='summer')+'</button>');

  page=page.replace('class="mobile-app detail-app stories-app"','class="mobile-app detail-app stories-app summer-story-app"')
    .replace('assets/project-winter.png','assets/project-summer.png').replace(projectData.winter.alt,projectData.summer.alt)
    .replace(projectData.winter.title,projectData.summer.title).replace(projectData.winter.description,'Camp, swimming and summer activities for local kids.')
    .replace('<strong>73%</strong>','<strong>10%</strong>').replace('aria-valuenow="73"','aria-valuenow="10"').replace('width:73%','width:10%')
    .replace('<strong>64</strong>','<strong>6</strong>').replace('aria-label="64 supporters"','aria-label="6 supporters"').replace('18 days left','43 days left')
    .replace('href="#community" aria-label="Back to community stories"','href="#community/completed" aria-label="Back to community stories"')
    .replace('href="#impact/winter"','href="#summer-story"').replace('href="#community-notes/winter"','href="#summer-story/notes"')
    .replace('href="#projects/winter"','href="#projects/summer"');
  if(!notes){const start=page.indexOf('<div class="impact-timeline">'),end=page.indexOf('</section>',start);
    const cards=summerStories.map((story,index)=>{let card=impactStoryMarkup(story,index);card=card.replace('data-read-impact=','data-read-summer=');if(index===2)card=card.replace('— In a child’s words','— A camper, age 8');return card;}).join('');
    page=page.slice(0,start)+'<div class="impact-timeline">'+cards+'</div>'+page.slice(end);
  }
  return page;
}
function openNfcProjectDialog(trigger){
  const dialog=document.querySelector('#preview-end');
  dialog.classList.add('nfc-project-dialog');
  dialog.innerHTML='<h2 id="end-heading">Link this project<br>to your NFC coin?</h2><div class="nfc-project-summary"><p>SUMMER · OPEN NOW</p><h3>Send 20 kids to summer camp</h3></div><p class="nfc-project-description">Next time you tap your coin, you’ll directly open this project.</p><button class="button orange" type="button" data-confirm-nfc>Link to my NFC coin</button><button class="nfc-not-now" type="button" data-cancel-nfc>Not now</button>';
  dialog.querySelector('[data-cancel-nfc]').onclick=()=>dialog.close();
  let writeController,timeout;
  const cancelWrite=()=>{clearTimeout(timeout);writeController?.abort();};
  dialog.addEventListener('close',cancelWrite,{once:true});
  dialog.addEventListener('cancel',cancelWrite,{once:true});
  window.addEventListener('hashchange',()=>{cancelWrite();if(dialog.open)dialog.close();},{once:true});
  const confirm=dialog.querySelector('[data-confirm-nfc]');
  const status=document.createElement('p');status.className='nfc-write-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');confirm.before(status);
  dialog.querySelector('.nfc-project-description').textContent='This replaces the link currently stored on your coin. Next time you tap it, the summer project will open.';
  const url='https://magicmenma.github.io/CFSGE-Seasonal-Giving/#summer-story';
  const heading=dialog.querySelector('#end-heading');
  const summary=dialog.querySelector('.nfc-project-summary');
  const description=dialog.querySelector('.nfc-project-description');
  const cancel=dialog.querySelector('[data-cancel-nfc]');
  const visual=document.createElement('div');visual.className='nfc-state-visual';visual.hidden=true;heading.before(visual);
  const warning='<svg width="64" height="60" viewBox="0 0 64 60" aria-hidden="true"><path d="M28 7a4.6 4.6 0 0 1 8 0l26 45a4.6 4.6 0 0 1-4 7H6a4.6 4.6 0 0 1-4-7Z" fill="#e9b83e"/><path d="M32 21v16" stroke="#65501c" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="46" r="2.5" fill="#65501c"/></svg>';
  function setState(state){
    dialog.dataset.nfcState=state;
    const simple=state!=='confirm';summary.hidden=simple;description.hidden=simple;heading.classList.toggle('nfc-visually-hidden',simple);visual.hidden=!simple;
    if(state==='waiting'){visual.innerHTML='<img src="assets/guide-tap.png" alt="Hold your NFC coin against the upper back of your phone">';confirm.hidden=true;}
    else if(state==='unsupported'){visual.innerHTML=warning;confirm.disabled=true;confirm.hidden=false;}
    else if(state==='success'){heading.classList.remove('nfc-visually-hidden');visual.innerHTML='<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#b9521a" stroke-width="4" aria-hidden="true"><circle cx="32" cy="32" r="27"/><path d="m19 32 9 9 18-21" stroke-linecap="round" stroke-linejoin="round"/></svg>';confirm.hidden=true;}
    else if(state==='error'){visual.innerHTML=warning;confirm.hidden=false;confirm.disabled=false;}
  }
  async function appleInstructions(){
    const instructions=document.createElement('div');instructions.className='nfc-apple-instructions';
    instructions.innerHTML='<p class="nfc-copy-feedback" role="status">Copying project link…</p><ol><li>Download <a href="https://apps.apple.com/app/nfc-tools/id1252962749" target="_blank" rel="noopener noreferrer">NFC Tools by wakdev</a>, or open it if installed.</li><li>Choose <strong>Write → Add a record → URL / URI</strong>.</li><li>Paste the copied link, then tap <strong>OK</strong>.</li><li>Tap <strong>Write</strong> and hold your coin near the top of your iPhone until writing is complete.</li></ol><input class="nfc-manual-link" readonly aria-label="Project link to copy" hidden>';
    status.after(instructions);const feedback=instructions.querySelector('.nfc-copy-feedback');
    const copy=async()=>{try{await navigator.clipboard.writeText(url);if(!dialog.open)return;feedback.textContent='Copied to clipboard.';instructions.querySelector('.nfc-manual-link').hidden=true;}catch{if(!dialog.open)return;feedback.textContent='Automatic copying was blocked. Select and copy the link below.';const field=instructions.querySelector('input');field.value=url;field.hidden=false;field.onclick=()=>field.select();}};
    await copy();
  }
  confirm.onclick=async()=>{
    if(confirm.disabled)return;
    const apple=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)||navigator.platform==='MacIntel';
    if(!('NDEFReader' in window)||!window.isSecureContext||location.protocol==='file:'||window.top!==window.self){
      setState('unsupported');heading.textContent='NFC writing unavailable';cancel.textContent='Close';
      status.textContent="This browser cannot write NFC tags. Use Chrome on an NFC-enabled Android phone.";
      if(apple)await appleInstructions();
      return;
    }
    writeController=new AbortController();const controller=writeController;
    setState('waiting');
    confirm.disabled=true;confirm.textContent='Waiting for your coin…';
    cancel.textContent='Cancel';
    status.textContent='Allow NFC access, then hold your coin against the back of your phone. Keep it there until writing finishes.';
    let timedOut=false;
    timeout=setTimeout(()=>{timedOut=true;controller.abort();},60000);
    try{
      const writer=new NDEFReader();
      await writer.write({records:[{recordType:'url',data:'https://magicmenma.github.io/CFSGE-Seasonal-Giving/#summer-story'}]},{overwrite:true,signal:controller.signal});
      if(controller.signal.aborted||!dialog.open)return;
      linkedNfcProject='summer';savedStories.add('summer');
      document.querySelectorAll('[data-save-story]').forEach(button=>{const key=button.dataset.saveStory;button.innerHTML=storyStar(savedStories.has(key),key===linkedNfcProject);button.setAttribute('aria-pressed',String(savedStories.has(key)));button.setAttribute('aria-label',(savedStories.has(key)?'Unsave':'Save')+' '+projectData[key].title);});
      setState('success');
      dialog.querySelector('#end-heading').textContent='Successfully written';
      status.textContent='Your coin now opens the summer project. You can remove it from your phone.';
      confirm.hidden=true;cancel.textContent='Done';
    }catch(error){
      if(!dialog.open||(controller.signal.aborted&&!timedOut))return;
      setState('error');heading.textContent='NFC writing failed';
      const messages={NotAllowedError:'NFC permission was denied. Allow NFC access in Chrome and try again.',NotSupportedError:'NFC is unavailable. Check that this phone and tag support NFC and NDEF writing.',NotReadableError:'Could not write the coin. Turn NFC on, use a writable NDEF tag, and hold it steady against your phone.',NetworkError:'The coin could not be written. Keep it steady and check that it is writable.',AbortError:timedOut?'No coin was written within 60 seconds. Try again when your coin is ready.':'Writing was cancelled.'};
      status.textContent=messages[error.name]||'Writing failed. Check that NFC is on and the coin is writable, then try again.';
      confirm.textContent='Try again';cancel.textContent='Not now';
    }finally{clearTimeout(timeout);if(dialog.dataset.nfcState!=='unsupported')confirm.disabled=false;}
  };
  dialog.addEventListener('close',()=>{delete dialog.dataset.nfcState;dialog.classList.remove('nfc-project-dialog');trigger?.focus();},{once:true});
  dialog.showModal();
}
const summerFullStories=[
  "Swimming lessons gave this child patient encouragement and repeated chances to try. At first, they needed a hand close by. When they finally floated independently, their instructor was there to celebrate. Support with the cost opened access to a safety skill their family wanted them to learn. It also gave the child a moment they could carry into their next challenge: the memory of trying something difficult and finding they could do it.",
  "A swimming pass helped a family turn an occasional outing into something they could enjoy repeatedly. The child could practise a little, play a little and come back without feeling they had to do everything in one visit. Their caregiver could say yes to another afternoon together with admission already covered. That excited preparation before bedtime held something important: a child looking forward to tomorrow and a family with a plan they could follow through on.",
  "For this eight-year-old, camp became the story they couldn’t wait to tell when school started. Their caregiver had wanted them to go, but the registration fee was beyond the family budget. Foundation support gave them a summer full of discoveries to bring back into the classroom. When classmates shared their favourite memories, this child had their own: a cabin, a friend and a waterslide that deserved most of the page."
];
function initSummerInteractions(){
 document.querySelectorAll('[data-read-summer]').forEach(button=>button.addEventListener('click',()=>{const story=summerStories[Number(button.dataset.readSummer)],dialog=document.querySelector('#preview-end');dialog.innerHTML='<h2 id="end-heading">'+story.title+'</h2><img class="dialog-project-photo" src="assets/'+story.image+'" alt="'+story.alt+'"><blockquote>“'+story.quote+'”</blockquote><p>'+escapeStory(summerFullStories[Number(button.dataset.readSummer)])+'</p><form method="dialog"><button class="button orange">Close</button></form>';dialog.showModal();}));
}









const winterFullStories=[
  [
    "A child’s old coat had become too small, but replacing winter clothing was another expense their caregiver had to plan around. A donated coat offered a comfortable fit and room to move. The child tested it with both arms in the air, already imagining wearing it outside. Support eased the cost for the household while meeting the child’s immediate need. On the next cold morning, getting dressed could be comfortable again, with sleeves that reached where they should.",
    "Community gifts of winter clothing help children stay warm and take part comfortably in everyday life."
  ],
  [
    "Winter warmth depends on more than a coat. Hats, mittens and scarves donated by community supporters helped this family cover the smaller essentials, too. The child delighted in matching the colours and finding a safe place to keep everything. Their caregiver had fewer seasonal items to buy, and the child could head outside prepared. The care people had put into making and gathering those pieces reached a family in the form of something useful every cold day."
  ],
  [
    "When a family is stretching every dollar, a coat that fits and keeps a child warm is the priority. Favourite colours don’t always get a say. A selection of donated coats gave this child a chance to choose. They tried on the purple one, discovered every pocket and then went and picked out a matching hat and gloves. They kept it on for the trip home. An essential need was met in a way that left them feeling listened to, with something they were proud to wear.",
    "A donated coat can give a child warmth, comfort and the meaningful experience of having their preference matter."
  ]
];

