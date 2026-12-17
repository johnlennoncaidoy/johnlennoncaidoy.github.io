const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const URL='http://localhost:8767/';const U=globalThis.URL;
async function np(b,opts={},init){const ctx=await b.newContext({viewport:{width:1280,height:900},...opts});const p=await ctx.newPage();p._errs=[];p.on('pageerror',e=>p._errs.push(e.message));
 await ctx.route('**/*supabase.co/**',r=>r.abort());await p.addInitScript(init||(()=>{localStorage.setItem('portfolio.welcomed','1')}));return p;}
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const R=[];const log=(k,v)=>R.push(k+': '+(typeof v==='string'?v:JSON.stringify(v)));
let p;
// corrupted storage
p=await np(b,{},()=>{localStorage.setItem('portfolio.welcomed','1');localStorage.setItem('portfolio.theme','<script>alert(1)</script>');});
await p.goto(URL);await p.waitForTimeout(800);log('garbage theme -> errors',p._errs);log('garbage theme -> bg',await p.evaluate(()=>getComputedStyle(document.body).backgroundColor));await p.close();
// storage blocked
p=await np(b,{},()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}});});
await p.goto(URL);await p.waitForTimeout(1200);log('storage blocked -> errors',p._errs);log('storage blocked -> h1',await p.locator('h1').first().innerText().catch(e=>'NONE'));await p.close();
// JS disabled
{const ctx=await b.newContext({javaScriptEnabled:false});const q=await ctx.newPage();await q.goto(URL);log('no-JS visible text',(await q.evaluate(()=>document.body.innerText)).trim().slice(0,120)||'(blank)');await ctx.close();}
// unknown hash / deep link
p=await np(b);await p.goto(URL+'#does-not-exist');await p.waitForTimeout(1000);log('unknown hash errors',p._errs);log('unknown hash scrollY',await p.evaluate(()=>scrollY));
await p.goto(URL+'#experience');await p.waitForTimeout(1500);log('deep link #experience top',await p.evaluate(()=>Math.round(document.getElementById('experience').getBoundingClientRect().top)));
await p.goto(URL+'?q=%3Cscript%3Ealert(1)%3C/script%3E#%3Cimg%20src=x%20onerror=alert(1)%3E');await p.waitForTimeout(800);log('malicious query/hash errors',p._errs);
// back button after nav click
await p.goto(URL);await p.waitForTimeout(800);await p.locator('a[href="#skills"][aria-label]').click();await p.waitForTimeout(1500);log('url after nav',p.url());
// links
const links=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>({h:a.getAttribute('href'),t:a.target,rel:a.rel,txt:(a.innerText||a.getAttribute('aria-label')||'').trim().slice(0,30)})));
log('external links missing noopener',links.filter(l=>/^https?:/.test(l.h)&&l.t==='_blank'&&!/noopener|noreferrer/.test(l.rel)));
log('external links same tab',links.filter(l=>/^https?:/.test(l.h)&&l.t!=='_blank').map(l=>l.h));
log('hash links with no target',await p.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(h.slice(1)))));
const local=[...new Set(links.map(l=>l.h).filter(h=>!/^(https?:|mailto:|#|tel:)/.test(h)))];
for(const h of local){const r=await p.request.get(new U(h,URL).href);log('local link '+h,r.status());}
log('mailto links',links.filter(l=>l.h.startsWith('mailto:')).map(l=>l.h));
log('imgs without alt',await p.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>!i.hasAttribute('alt')).map(i=>i.src)));
log('buttons without name',await p.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>!(x.innerText.trim()||x.getAttribute('aria-label'))).length));
// dialogs: focus trap + double close
await p.evaluate(()=>document.querySelector('#work').scrollIntoView({behavior:'instant'}));await p.waitForTimeout(600);
const thumb=p.locator('#work button:has(img)').first();
if(await thumb.count()){await thumb.click();await p.waitForTimeout(900);
 for(let i=0;i<25;i++)await p.keyboard.press('Tab');
 log('drawer: focus still inside after 25 tabs',await p.evaluate(()=>!!document.activeElement.closest('[role=dialog][aria-label^=Screenshot]')));
 await p.keyboard.press('Escape');await p.keyboard.press('Escape');await p.waitForTimeout(600);log('drawer double-esc: body class',await p.evaluate(()=>document.body.className));
 log('drawer focus returned to thumbnail',await p.evaluate(()=>document.activeElement?.tagName+':'+(document.activeElement?.getAttribute('aria-label')||'').slice(0,30)));}
// theme rapid switching
log('errors so far',p._errs);await p.close();
// phone: sheets
p=await np(b,{viewport:{width:390,height:844},hasTouch:true,isMobile:true});await p.goto(URL);await p.waitForTimeout(800);
await p.evaluate(()=>document.querySelector('#experience').scrollIntoView({behavior:'instant'}));await p.waitForTimeout(800);
const rail=p.locator('#experience button[aria-haspopup]').first();await rail.tap();await p.waitForTimeout(700);
for(let i=0;i<20;i++)await p.keyboard.press('Tab');log('sheet: focus inside after 20 tabs',await p.evaluate(()=>!!document.activeElement.closest('[aria-label$="details"]')));
await p.keyboard.press('Escape');await p.waitForTimeout(500);log('sheet focus returned to rail',await p.evaluate(()=>document.activeElement?.getAttribute('aria-label')));
// rapid open-close
await rail.tap();await p.waitForTimeout(50);await p.keyboard.press('Escape');await rail.tap();await p.waitForTimeout(50);await p.keyboard.press('Escape');await p.waitForTimeout(800);
log('rapid open/close: dialogs left, body class',[await p.locator('[aria-label$="details"]').count(),await p.evaluate(()=>document.body.className)]);
// open skills sheet then rotate to desktop
await p.evaluate(()=>document.querySelector('#skills').scrollIntoView({behavior:'instant'}));await p.waitForTimeout(800);
await p.locator('#skills button[aria-haspopup]').first().tap();await p.waitForTimeout(600);
await p.setViewportSize({width:1024,height:700});await p.waitForTimeout(800);
log('skills sheet then resize to 1024: sheets, body class, can scroll',[await p.locator('[aria-label$="details"]').count(),await p.evaluate(()=>document.body.className)]);
await p.setViewportSize({width:390,height:844});
await p.evaluate(()=>document.querySelector('#experience').scrollIntoView({behavior:'instant'}));await p.waitForTimeout(600);
await rail.tap();await p.waitForTimeout(600);await p.setViewportSize({width:1280,height:800});await p.waitForTimeout(800);
log('experience sheet then resize to 1280: sheet visible',await p.locator('[aria-label$="details"]').isVisible().catch(()=>false));
await p.screenshot({path:'/tmp/qa-resize.png'});
log('phone errors',p._errs);await p.close();
// inbox
p=await np(b);await p.goto(URL+'inbox.html');await p.waitForTimeout(800);
await p.click('button[type=submit]');await p.waitForTimeout(300);
log('inbox empty submit: validation msg',await p.evaluate(()=>document.querySelector('input[type=email]').validationMessage));
await p.fill('input[type=email]','not-an-email');await p.fill('input[type=password]','x');await p.click('button[type=submit]');await p.waitForTimeout(300);
log('inbox bad email: validation msg',await p.evaluate(()=>document.querySelector('input[type=email]').validationMessage));
await p.fill('input[type=email]','qa@example.com');await p.click('button[type=submit]');await p.waitForTimeout(1500);
log('inbox network down: shown',(await p.locator('[role=alert]').allInnerTexts()));
log('inbox errors',p._errs);await p.close();
// inbox wrong password mocked
{const ctx=await b.newContext();const q=await ctx.newPage();await ctx.route('**/*supabase.co/**',r=>r.request().url().includes('/auth/v1/token')?r.fulfill({status:400,contentType:'application/json',body:JSON.stringify({code:'invalid_credentials',error_code:'invalid_credentials',msg:'Invalid login credentials'})}):r.abort());
 await q.goto(URL+'inbox.html');await q.waitForTimeout(600);await q.fill('input[type=email]','qa@example.com');await q.fill('input[type=password]','wrong');
 for(let i=0;i<5;i++){await q.click('button[type=submit]');await q.waitForTimeout(250);}
 log('inbox wrong pw shown',await q.locator('[role=alert]').allInnerTexts());log('inbox title/robots',await q.evaluate(()=>[document.title,document.querySelector('meta[name=robots]')?.content]));
 await ctx.close();}
console.log(R.join('\n'));await b.close();})();
