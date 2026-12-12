const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const [r,n]=process.argv[2].split('-').map(Number);
await p.goto(`http://localhost:4211/?cbt=round-${r}`,{waitUntil:'networkidle'});
for(let i=1;i<n;i++) await p.getByRole('button',{name:/다음/}).last().click();
await p.waitForTimeout(300);
console.log(await p.evaluate(()=>[...document.querySelectorAll('table')].map(t=>[t.scrollWidth,t.parentElement.clientWidth,[...t.querySelectorAll('th')].map(h=>h.offsetWidth).join('/')])));
await b.close();})();
