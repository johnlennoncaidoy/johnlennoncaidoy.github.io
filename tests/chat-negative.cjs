const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const URL='http://localhost:8767/';
// mock supabase backend; mode controls failures
function mock(page, mode){
  const now=new Date().toISOString();
  let conv=null, msgs=[], id=1;
  return page.route('**/*supabase.co/**', async r=>{
    const u=r.request().url(), m=r.request().method();
    if(mode==='down') return r.abort();
    if(u.includes('/realtime/')) return r.abort();
    if(u.includes('/auth/v1/signup')||u.includes('/auth/v1/token')){
      return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({access_token:'x.eyJzdWIiOiJ1MSJ9.y',token_type:'bearer',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,refresh_token:'r',user:{id:'u1',aud:'authenticated',role:'authenticated',is_anonymous:true,app_metadata:{},user_metadata:{},created_at:now}})});}
    if(u.includes('/rest/v1/conversations')){
      if(m==='GET') return r.fulfill({status:200,contentType:'application/json',body:conv?JSON.stringify(conv):'',headers:{}}).catch(()=>{});
      if(m==='POST'){ if(mode==='rls') return r.fulfill({status:403,contentType:'application/json',body:JSON.stringify({code:'42501',message:'new row violates row-level security policy for table "conversations"'})});
        const b=JSON.parse(r.request().postData()); conv={id:'c1',visitor_id:'u1',...b,created_at:now}; return r.fulfill({status:201,contentType:'application/json',body:JSON.stringify(conv)});}
    }
    if(u.includes('/rest/v1/messages')){
      if(m==='GET') return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(msgs)});
      if(m==='POST'){ if(mode==='flood') return r.fulfill({status:400,contentType:'application/json',body:JSON.stringify({code:'P0001',message:'Too many messages. Please wait a minute.'})});
        const b=JSON.parse(r.request().postData()); await new Promise(z=>setTimeout(z,mode==='slow'?1500:50));
        const msg={id:id++,conversation_id:'c1',sender_id:'u1',from_owner:false,body:b.body.trim(),created_at:new Date().toISOString(),read_at:null}; msgs.push(msg); return r.fulfill({status:201,contentType:'application/json',body:JSON.stringify(msg)});}
    }
    if(u.includes('/rest/v1/rpc/')) return r.fulfill({status:200,contentType:'application/json',body:'false'});
    return r.fulfill({status:200,contentType:'application/json',body:'{}'});
  });
}
async function newPage(b,mode,opts={}){
  const p=await b.newPage({viewport:{width:1280,height:900},...opts});
  p._errs=[];p.on('pageerror',e=>p._errs.push(e.message));p.on('console',m=>{if(m.type()==='error')p._errs.push('console: '+m.text().slice(0,140))});
  await mock(p,mode);
  await p.addInitScript(()=>{localStorage.setItem('portfolio.welcomed','1')});
  return p;
}
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const R=[];const log=(k,v)=>{R.push(k+': '+v);};
// ---- chat validation
let p=await newPage(b,'ok');await p.goto(URL);await p.waitForTimeout(800);
await p.click('button[aria-label^="Open chat"]');await p.waitForTimeout(800);
const dlg=p.locator('[role=dialog][aria-label^="Chat"]');
const name=dlg.locator('input[autocomplete=name]'),email=dlg.locator('input[type=email]'),ta=dlg.locator('textarea');
const send=dlg.locator('button[aria-label=Send]');
log('send disabled when empty',await send.isDisabled());
await ta.fill('   \n  ');log('send disabled whitespace only',await send.isDisabled());
await ta.press('Enter');await p.waitForTimeout(300);log('enter on whitespace sends? msgs',await dlg.locator('li, [data-msg]').count());
await ta.fill('Hello there');await send.click();await p.waitForTimeout(400);
log('missing name+email -> hint',(await dlg.innerText()).match(/required[^\n]*/i)?.[0]);
log('aria-invalid name',await name.getAttribute('aria-invalid'));
await name.fill('A');await email.fill('a@b.co');await send.click();await p.waitForTimeout(400);log('1-char name blocked; aria-invalid',await name.getAttribute('aria-invalid'));
await name.fill('   ');log('spaces-only name invalid',await name.getAttribute('aria-invalid'));
await name.fill('Lennon Tester');
for (const e of ['plainaddress','a@b','@b.co','a b@c.co','a@b.c','a@@b.co','test@test..com','x@y.z.','"><img src=x>@a.co']) {
  await email.fill(e);await p.waitForTimeout(80);
  log(`email "${e}" accepted?`,(await email.getAttribute('aria-invalid'))!=='true');
  if((await email.getAttribute('aria-invalid'))!=='true'){ /* got sent; reset page */ }
}
await p.close();
// XSS + long text, using fresh page
p=await newPage(b,'ok');await p.goto(URL);await p.waitForTimeout(800);await p.click('button[aria-label^="Open chat"]');await p.waitForTimeout(800);
let d=p.locator('[role=dialog][aria-label^="Chat"]');
await d.locator('input[autocomplete=name]').fill('<b>Bold</b>');await d.locator('input[type=email]').fill('qa@example.com');
const xss='<img src=x onerror="window.__xss=1"><script>window.__xss=2</script>';
await d.locator('textarea').fill(xss);await d.locator('button[aria-label=Send]').click();await p.waitForTimeout(800);
log('xss executed',await p.evaluate(()=>window.__xss||0));log('xss shown as text',(await d.innerText()).includes('<img src=x'));
const long='x'.repeat(2500);await d.locator('textarea').fill(long);log('textarea length after 2500 paste',(await d.locator('textarea').inputValue()).length);
// double submit
await d.locator('textarea').fill('double');await d.locator('button[aria-label=Send]').dblclick();await p.waitForTimeout(800);
log('double-click sends count',(await d.innerText()).split('\n').filter(l=>l.trim()==='double').length);
// name field after first message
log('name field still shown after first msg',await d.locator('input[autocomplete=name]').count());
await p.screenshot({path:'/tmp/qa-chat.png'});await p.close();
// ---- backend errors
for (const mode of ['down','rls','flood']){
  p=await newPage(b,mode);await p.goto(URL);await p.waitForTimeout(800);await p.click('button[aria-label^="Open chat"]');await p.waitForTimeout(1500);
  d=p.locator('[role=dialog][aria-label^="Chat"]');
  if(mode!=='down'){await d.locator('input[autocomplete=name]').fill('QA Person');await d.locator('input[type=email]').fill('qa@example.com');await d.locator('textarea').fill('hi');await d.locator('button[aria-label=Send]').click();await p.waitForTimeout(800);}
  const t=(await d.innerText()).replace(/\s+/g,' ');
  log(`backend ${mode} message`,t.slice(0,400));
  if(mode==='down')await p.screenshot({path:'/tmp/qa-down.png'});
  if(mode==='rls'){log('text kept after error',await d.locator('textarea').inputValue());await p.screenshot({path:'/tmp/qa-rls.png'});}
  await p.close();}
console.log(R.join('\n'));await b.close();})();
