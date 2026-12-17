const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const URL='http://localhost:8767/';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const R=[];const log=(k,v)=>R.push(k+': '+(typeof v==='string'?v:JSON.stringify(v)));
// welcome: Esc + Skip, focus trap
for (const how of ['esc','skip']){const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route('**/*supabase.co/**',r=>r.abort());
 await p.goto(URL);await p.waitForTimeout(1200);
 if(how==='esc'){for(let i=0;i<30;i++)await p.keyboard.press('Tab');log('welcome trap after 30 tabs',await p.evaluate(()=>!!document.activeElement.closest('[aria-labelledby=welcome-title]')));await p.keyboard.press('Escape');}
 else await p.getByRole('button',{name:/Skip intro/}).click();
 await p.waitForTimeout(600);log('welcome closed by '+how,await p.locator('[aria-labelledby=welcome-title]').count()===0);
 await p.reload();await p.waitForTimeout(1000);log('welcome stays closed after reload ('+how+')',await p.locator('[aria-labelledby=welcome-title]').count()===0);log('errors',errs);await p.close();}
// counter
{const p=await b.newPage({viewport:{width:1280,height:900}});await p.route('**/*supabase.co/**',r=>r.request().url().includes('/auth/v1/signup')?r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({access_token:'a.eyJzdWIiOiJ1MSJ9.b',token_type:'bearer',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,refresh_token:'r',user:{id:'u1',aud:'authenticated',role:'authenticated',is_anonymous:true,app_metadata:{},user_metadata:{},created_at:new Date().toISOString()}})}):r.request().url().includes('/rest/v1/conversations')?r.fulfill({status:200,contentType:'application/json',body:''}):r.abort());
 await p.addInitScript(()=>localStorage.setItem('portfolio.welcomed','1'));await p.goto(URL);await p.waitForTimeout(800);await p.click('button[aria-label^="Open chat"]');await p.waitForTimeout(1200);
 const ta=p.locator('textarea');await ta.fill('x'.repeat(100));log('counter hidden at 100',await p.locator('#chat-counter').count());
 await ta.fill('x'.repeat(1850));log('counter at 1850',await p.locator('#chat-counter').innerText());
 await ta.fill('x'.repeat(2600));log('counter at limit',await p.locator('#chat-counter').innerText());await p.screenshot({path:'/tmp/qa-counter.png'});await p.close();}
// themes + quick view focus trap & restore
{const p=await b.newPage({viewport:{width:1440,height:900}});await p.route('**/*supabase.co/**',r=>r.abort());await p.addInitScript(()=>localStorage.setItem('portfolio.welcomed','1'));await p.goto(URL);await p.waitForTimeout(1000);
 const th=p.locator('button[aria-label=Themes]');await th.focus();await p.keyboard.press('Enter');await p.waitForTimeout(600);
 for(let i=0;i<40;i++)await p.keyboard.press('Tab');log('themes trap',await p.evaluate(()=>!!document.activeElement.closest('[role=dialog]')));
 await p.keyboard.press('Escape');await p.waitForTimeout(500);log('themes focus back',await p.evaluate(()=>document.activeElement.getAttribute('aria-label')));
 const qv=p.getByRole('button',{name:/60-second/i}).first();
 if(await qv.count()){await qv.focus();await p.keyboard.press('Enter');await p.waitForTimeout(600);for(let i=0;i<20;i++)await p.keyboard.press('Tab');log('quickview trap',await p.evaluate(()=>!!document.activeElement.closest('[role=dialog]')));await p.keyboard.press('Escape');await p.waitForTimeout(500);log('quickview focus back',await p.evaluate(()=>document.activeElement.innerText.slice(0,40)));}
 else log('quickview button','not found');await p.close();}
// sweep: themes x viewports
const themes=await (async()=>{const p=await b.newPage();await p.goto(URL);const t=await p.evaluate(()=>0);await p.close();return null})();
const ids=process.argv.slice(2);
const sizes=[[360,740],[390,844],[768,1024],[1024,768],[1440,900],[1920,1080]];
let bad=[];
for(const [w,h] of sizes) for(const id of ids){const p=await b.newPage({viewport:{width:w,height:h},hasTouch:w<800,isMobile:w<800});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route('**/*supabase.co/**',r=>r.abort());
 await p.addInitScript(t=>{localStorage.setItem('portfolio.welcomed','1');localStorage.setItem('portfolio.theme',t)},id);await p.goto(URL);await p.waitForTimeout(500);
 // scroll through whole page
 const H=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<H;y+=h*0.8){await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(60);}
 await p.waitForTimeout(300);
 const sw=await p.evaluate(()=>document.documentElement.scrollWidth);const secs=await p.evaluate(()=>['about','work','skills','experience','playbook','contact'].filter(id=>!document.getElementById(id)));
 const wide=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&getComputedStyle(e).position!=='fixed'&&!e.closest('[class*=overflow-x],[class*=overflow-hidden],.overflow-x-auto')}).slice(0,3).map(e=>e.tagName+'.'+String(e.className).slice(0,40)));
 if(sw>w||errs.length||secs.length) bad.push({w,id,sw,errs,secs,wide});
 if(id===ids[0]) await p.screenshot({path:`/tmp/sweep-${w}.png`});
 await p.close();}
log('sweep combos',sizes.length*ids.length);log('sweep problems',bad);
console.log(R.join('\n'));await b.close();})();
