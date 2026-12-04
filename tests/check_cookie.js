'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../cookie.js'), 'utf8');
const key = 'alfa_privacy_notice_v1';
function boot(storage = new Map(), blocked = false) {
  const elements = {};
  const doc = { activeElement: null, getElementById: id => elements[id] };
  for (const id of ['cookie-notice','cookie-settings','cookie-ack','cookie-dismiss','cookie-title']) {
    elements[id] = { hidden: true, attrs: {}, events: {}, setAttribute(k,v){this.attrs[k]=v;}, addEventListener(k,v){this.events[k]=v;}, focus(){doc.activeElement=this;}, contains(e){return Object.values(elements).includes(e) && e!==elements['cookie-settings'];} };
  }
  const access = fn => { if(blocked) throw Error('unavailable'); return fn(); };
  const localStorage = {getItem:k=>access(()=>storage.get(k)??null),setItem:(k,v)=>access(()=>storage.set(k,v)),removeItem:k=>access(()=>storage.delete(k))};
  vm.runInNewContext(source,{document:doc,localStorage,Date});
  return {notice:elements['cookie-notice'],settings:elements['cookie-settings'],ack:()=>elements['cookie-ack'].events.click(),dismiss:()=>elements['cookie-dismiss'].events.click(),open:()=>elements['cookie-settings'].events.click(),doc};
}
const storage = new Map();
let b=boot(storage);
assert.equal(b.notice.hidden,false);
assert.equal(b.settings.hidden,false);
b.ack();
assert.equal(b.notice.hidden,true);
assert(Number(storage.get(key)) > Date.now()+179*86400000);
assert(Number(storage.get(key)) <= Date.now()+180*86400000);
b=boot(storage);assert.equal(b.notice.hidden,true);
b.open();assert.equal(b.notice.hidden,false);assert.equal(b.settings.attrs['aria-expanded'],'true');
b.dismiss();assert.equal(b.notice.hidden,true);assert.equal(storage.has(key),false);
assert.equal(b.doc.activeElement,b.settings);
assert.equal(boot(storage).notice.hidden,false);
storage.set(key,String(Date.now()-1000));
assert.equal(boot(storage).notice.hidden,false);assert.equal(storage.has(key),false);
b=boot(new Map(),true);assert.equal(b.notice.hidden,false);b.ack();assert.equal(b.notice.hidden,true);
console.log('Cookie notice: first visit, remember, expiry, reopen, decline and blocked storage passed');
