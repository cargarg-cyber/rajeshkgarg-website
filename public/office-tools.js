(()=>{
const $=s=>document.querySelector(s), lang=$('#language');
let i=0;
try{i=Number(localStorage.getItem('rg-language'))||0}catch{}
if(![0,1,2].includes(i)) i=0;
if(lang)lang.selectedIndex=i;
if(lang)lang.onchange=()=>{try{localStorage.setItem('rg-language',lang.selectedIndex)}catch{} i=lang.selectedIndex;translate();render()};
const punjab=x=>'ਜਨਵਰੀ ਫ਼ਰਵਰੀ ਮਾਰਚ ਅਪ੍ਰੈਲ ਮਈ ਜੂਨ ਜੁਲਾਈ ਅਗਸਤ ਸਤੰਬਰ ਅਕਤੂਬਰ ਨਵੰਬਰ ਦਸੰਬਰ'.split(' ')[x.getUTCMonth()]+' '+x.getUTCFullYear();
const tr=s=>s.split('|')[i]||s.split('|')[0];
const labels=['GST, income tax, TDS, TCS, ESI, EPF and company law due dates.|जीएसटी, आयकर, टीडीएस, टीसीएस, ईएसआई, ईपीएफ और कंपनी कानून की तारीखें।|ਜੀਐਸਟੀ, ਆਮਦਨ ਕਰ, ਟੀਡੀਐਸ, ਟੀਸੀਐਸ, ਈਐਸਆਈ, ਈਪੀਐਫ ਅਤੇ ਕੰਪਨੀ ਕਾਨੂੰਨ ਦੀਆਂ ਮਿਤੀਆਂ।','GST, TDS, income tax and company law filing dates.|जीएसटी, टीडीएस, आयकर और कंपनी कानून की फाइलिंग तारीखें।|ਜੀਐਸਟੀ, ਟੀਡੀਐਸ, ਆਮਦਨ ਕਰ ਅਤੇ ਕੰਪਨੀ ਕਾਨੂੰਨ ਦੀਆਂ ਮਿਤੀਆਂ।','Tax & Company Law Updates|कर और कंपनी कानून समाचार|ਟੈਕਸ ਅਤੇ ਕੰਪਨੀ ਕਾਨੂੰਨ ਖ਼ਬਰਾਂ','Company Law|कंपनी कानून|ਕੰਪਨੀ ਕਾਨੂੰਨ','EMI Schedule|ईएमआई का विवरण|ਕਿਸ਼ਤਾਂ ਦਾ ਵੇਰਵਾ','EMI No.|किस्त संख्या|ਕਿਸ਼ਤ ਨੰਬਰ','Interest|ब्याज|ਵਿਆਜ','Principal|मूलधन|ਮੂਲਧਨ','Opening balance|शुरुआती बकाया|ਸ਼ੁਰੂਆਤੀ ਬਕਾਇਆ','Closing balance|शेष बकाया|ਬਾਕੀ ਰਕਮ','Income Tax & TDS|आयकर और टीडीएस|ਆਮਦਨ ਕਰ ਅਤੇ ਟੀਡੀਐਸ','Acts, Notifications & Appeals|अधिनियम, अधिसूचनाएँ और अपील|ਕਾਨੂੰਨ, ਨੋਟੀਫਿਕੇਸ਼ਨ ਅਤੇ ਅਪੀਲਾਂ','No matching resources found.|कोई परिणाम नहीं मिला।|ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ।','Tax Calendar|टैक्स कैलेंडर|ਟੈਕਸ ਕੈਲੰਡਰ','GST, TDS and income tax filing dates.|जीएसटी, टीडीएस और आयकर की तारीखें।|ਜੀਐਸਟੀ, ਟੀਡੀਐਸ ਅਤੇ ਆਮਦਨ ਕਰ ਦੀਆਂ ਮਿਤੀਆਂ।',
'From date|शुरू की तारीख|ਸ਼ੁਰੂ ਦੀ ਮਿਤੀ','To date|अंतिम तारीख|ਅੰਤਿਮ ਮਿਤੀ','Clear filters|फ़िल्टर हटाएँ|ਫਿਲਟਰ ਹਟਾਓ','Interest Calculator|ब्याज कैलकुलेटर|ਵਿਆਜ ਕੈਲਕੁਲੇਟਰ','Principal (₹)|मूलधन (₹)|ਮੂਲਧਨ (₹)','Simple interest|साधारण ब्याज|ਸਧਾਰਨ ਵਿਆਜ','Total amount|कुल राशि|ਕੁੱਲ ਰਕਮ','Judgments & Circulars|निर्णय और परिपत्र|ਫ਼ੈਸਲੇ ਅਤੇ ਸਰਕੂਲਰ','Monthly and quarterly schedules are indicative. Check the scope of any extension before filing.|ये सामान्य मासिक और तिमाही तारीखें हैं। फाइल करने से पहले जाँचें कि बढ़ी तारीख आप पर लागू है या नहीं।|ਇਹ ਆਮ ਮਹੀਨਾਵਾਰ ਅਤੇ ਤਿਮਾਹੀ ਮਿਤੀਆਂ ਹਨ। ਫਾਈਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਮਿਆਦ ਵਧਾਉਣ ਦੀਆਂ ਸ਼ਰਤਾਂ ਵੇਖੋ।',
'GST Refunds|जीएसटी रिफंड|ਜੀਐਸਟੀ ਰਿਫੰਡ','GST Notices|जीएसटी नोटिस|ਜੀਐਸਟੀ ਨੋਟਿਸ','Income Tax Returns|आयकर रिटर्न|ਆਮਦਨ ਕਰ ਰਿਟਰਨ','Income Tax Assessments|आयकर निर्धारण|ਆਮਦਨ ਕਰ ਮੁਲਾਂਕਣ','Qualification|योग्यता|ਯੋਗਤਾ','Professional Philosophy|कार्य सिद्धांत|ਕੰਮ ਦੇ ਅਸੂਲ','Call office|कार्यालय फ़ोन|ਦਫ਼ਤਰ ਫ਼ੋਨ','Get directions ↗|रास्ता देखें ↗|ਰਸਤਾ ਵੇਖੋ ↗','Income Tax Calculator|आयकर कैलकुलेटर|ਆਮਦਨ ਕਰ ਕੈਲਕੁਲੇਟਰ','Rajesh Garg is a Chartered Accountant based in Ludhiana, Punjab. He advises individuals and businesses on GST and income tax matters.|राजेश गर्ग लुधियाना, पंजाब में चार्टर्ड अकाउंटेंट हैं। वे व्यक्तियों और व्यवसायों को जीएसटी और आयकर मामलों में सलाह देते हैं।|ਰਾਜੇਸ਼ ਗਰਗ ਲੁਧਿਆਣਾ, ਪੰਜਾਬ ਵਿੱਚ ਚਾਰਟਰਡ ਅਕਾਊਂਟੈਂਟ ਹਨ। ਉਹ ਵਿਅਕਤੀਆਂ ਅਤੇ ਕਾਰੋਬਾਰਾਂ ਨੂੰ ਜੀਐਸਟੀ ਅਤੇ ਆਮਦਨ ਕਰ ਬਾਰੇ ਸਲਾਹ ਦਿੰਦੇ ਹਨ।',

'RD Calculator|आरडी कैलकुलेटर|ਆਰਡੀ ਕੈਲਕੁਲੇਟਰ','FD Calculator|एफडी कैलकुलेटर|ਐੱਫਡੀ ਕੈਲਕੁਲੇਟਰ','Monthly deposit (₹)|मासिक जमा (₹)|ਮਹੀਨਾਵਾਰ ਜਮ੍ਹਾਂ (₹)','Deposit amount (₹)|जमा राशि (₹)|ਜਮ੍ਹਾਂ ਰਕਮ (₹)','Start date|शुरुआत की तारीख|ਸ਼ੁਰੂਆਤੀ ਤਾਰੀਖ','Years|साल|ਸਾਲ','Days|दिन|ਦਿਨ','Total deposit|कुल जमा|ਕੁੱਲ ਜਮ੍ਹਾਂ','Interest earned|ब्याज|ਵਿਆਜ','Maturity amount|मैच्योरिटी राशि|ਮਿਆਦ ਪੂਰੀ ਹੋਣ ਉੱਤੇ ਰਕਮ','Maturity date|मैच्योरिटी तारीख|ਮਿਆਦ ਪੂਰੀ ਹੋਣ ਦੀ ਤਾਰੀਖ',
'Home|होम|ਮੁੱਖ ਪੰਨਾ','About|परिचय|ਜਾਣ-ਪਛਾਣ','Contact|संपर्क|ਸੰਪਰਕ','Knowledge Centre|ज्ञान केंद्र|ਜਾਣਕਾਰੀ ਕੇਂਦਰ','Tax Resources|टैक्स संसाधन|ਟੈਕਸ ਸਰੋਤ','Tax Knowledge Centre|कर ज्ञान केंद्र|ਟੈਕਸ ਜਾਣਕਾਰੀ ਕੇਂਦਰ','Taxation Updates|कर संबंधी समाचार|ਟੈਕਸ ਖ਼ਬਰਾਂ','Tax & Legal Resources|कर और कानूनी संसाधन|ਟੈਕਸ ਅਤੇ ਕਾਨੂੰਨੀ ਸਰੋਤ','Professional Memberships|पेशेवर सदस्यताएँ|ਪੇਸ਼ੇਵਰ ਮੈਂਬਰਸ਼ਿਪ','Professional Profile|व्यावसायिक परिचय|ਪੇਸ਼ੇਵਰ ਜਾਣਕਾਰੀ','Areas of Expertise|कार्य क्षेत्र|ਕੰਮ ਦੇ ਖੇਤਰ','Office location|कार्यालय का पता|ਦਫ਼ਤਰ ਦਾ ਪਤਾ','Visit our Ludhiana office|लुधियाना कार्यालय|ਲੁਧਿਆਣਾ ਦਫ਼ਤਰ','GST Services|जीएसटी सेवाएँ|ਜੀਐਸਟੀ ਸੇਵਾਵਾਂ','Menu|मेन्यू|ਮੀਨੂ','Practical tax guides|कर मार्गदर्शिका|ਟੈਕਸ ਗਾਈਡ','Due dates & filing calendars|रिटर्न की तारीखें|ਰਿਟਰਨ ਦੀਆਂ ਤਾਰੀਖਾਂ','Official News & Notification Portals|सरकारी समाचार और अधिसूचनाएँ|ਸਰਕਾਰੀ ਖ਼ਬਰਾਂ ਅਤੇ ਨੋਟੀਫਿਕੇਸ਼ਨ','Search updates|समाचार खोजें|ਖ਼ਬਰਾਂ ਖੋਜੋ','Tax calendar|टैक्स कैलेंडर|ਟੈਕਸ ਕੈਲੰਡਰ','Loan amount (₹)|ऋण राशि (₹)|ਕਰਜ਼ੇ ਦੀ ਰਕਮ (₹)','Annual interest (%)|सालाना ब्याज (%)|ਸਾਲਾਨਾ ਵਿਆਜ (%)','Months|महीने|ਮਹੀਨੇ','Monthly EMI|मासिक किस्त|ਮਹੀਨਾਵਾਰ ਕਿਸ਼ਤ','Total interest|कुल ब्याज|ਕੁੱਲ ਵਿਆਜ','Total payment|कुल भुगतान|ਕੁੱਲ ਭੁਗਤਾਨ','EMI Calculator|ईएमआई कैलकुलेटर|ਈਐਮਆਈ ਕੈਲਕੁਲੇਟਰ','Standard dates for monthly filers. Check official extensions before filing.|मासिक फाइलिंग की सामान्य तारीखें। बढ़ी हुई तारीख सरकारी पोर्टल पर जाँचें।|ਮਹੀਨਾਵਾਰ ਫਾਈਲਿੰਗ ਦੀਆਂ ਆਮ ਤਾਰੀਖਾਂ। ਵਧੀਆਂ ਤਾਰੀਖਾਂ ਸਰਕਾਰੀ ਪੋਰਟਲ ਉੱਤੇ ਵੇਖੋ।'];
const nodes=[...document.querySelectorAll('a,h1,h2,h3,span,.menu,label b,p,#reset-news')].filter(n=>!n.children.length).map(n=>[n,labels.find(l=>l.split('|')[0]===n.textContent.trim())]).filter(x=>x[1]);
function translate(){for(const [n,l] of nodes){n.textContent=tr(l);n.lang=['en','hi','pa'][i]}
if($('#tool-search'))$('#tool-search').placeholder=tr('Search resources|संसाधन खोजें|ਸਰੋਤ ਖੋਜੋ')}
translate();
const resource=$('#tool-search');
if(resource){
 const norm=s=>s.toLowerCase().replace(/[\s&.,/–-]+/g,'');
 const groups=Array.from(document.querySelectorAll('details.desk'),(el,k)=>({el,title:el.querySelector('summary').textContent,links:[...el.querySelectorAll('.resource-card')],keys:['gst जीएसटी ਜੀਐਸਟੀ','income tax tds आयकर ਆਮਦਨ','act notification appeal कानून ਕਾਨੂੰਨ','official news notification portals समाचार ਖ਼ਬਰਾਂ','judgments judgements circulars निर्णय फैसले ਪਰਿਪੱਤਰ','emi ema loan schedule amortization किस्त ब्याज मूलधन ਕਿਸ਼ਤ','fd fixed deposit','rd recurring deposit','simple interest ब्याज ਵਿਆਜ'][k]}));
 let saved=null;
 resource.oninput=()=>{
 const terms=resource.value.trim().toLowerCase().split(/\s+/).map(norm).filter(Boolean);
 const match=s=>terms.every(t=>['rd','fd','emi'].includes(t)?s.toLowerCase().split(/[^a-z]+/).includes(t):norm(s).includes(t));
 if(terms.length&&!saved)saved=groups.map(g=>g.el.open);
 let count=0;
 groups.forEach(({el,title,links,keys},k)=>{
 const header=title+' '+keys+' '+el.querySelector('summary').textContent;
 const all=match(header);
 links.forEach(a=>a.hidden=!all&&!match(header+' '+a.textContent+' '+a.href));
 el.hidden=links.length?!links.some(a=>!a.hidden):!match(header+' '+el.querySelector('form').textContent);
 if(!el.hidden)count++;
 if(terms.length)el.open=!el.hidden;else if(saved)el.open=saved[k];
 });
 if(!terms.length)saved=null;
 $('#empty-resources').hidden=!!count;
 if(terms.length&&!$('#emi').hidden&&/schedule|amortiz|principal|किस्त|ਕਿਸ਼ਤ/i.test(resource.value))$('#repayment').open=true
 };
}
const grid=$('.news-grid'),query=$('#find-news');
if(grid&&query){
const from=$('#from-news'),to=$('#to-news');
from.oninput=to.oninput=search;
$('#reset-news').onclick=()=>{query.value=from.value=to.value='';$('.filters button').click();search()};

function search(){
 const terms=query.value.toLowerCase().trim().split(/\s+/);let count=0;
 for(const card of grid.children){const day=card.dataset.day||"";card.hidden=(from.value&&day<from.value)||(to.value&&day>to.value)||!terms.every(t=>card.textContent.toLowerCase().includes(t));if(!card.hidden)count++}
 $('#found').textContent=count+' '+tr('results|परिणाम|ਨਤੀਜੇ')
}
new MutationObserver(search).observe(grid,{childList:true});query.oninput=search;search()
}
const form=$('#loan'),money=x=>x.toLocaleString('en-IN',{style:'currency',currency:'INR'});
const currency=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'});
function emi(){
 if(!form)return;
 const body=$('#repayment tbody'),foot=$('#repayment tfoot');
 const [p,r,n]=Array.from(form.querySelectorAll('input'),a=>a.valueAsNumber);
 const outputs=form.querySelectorAll('output');
 body?.replaceChildren();foot?.replaceChildren();
 if(!form.checkValidity()){outputs.forEach(o=>o.textContent='—');return}
 const m=r/1200,payment=m?p*m/-Math.expm1(-n*Math.log1p(m)):p/n;
 const loan=Math.round(p*100),total=Math.round(payment*n*100);
 const fmt=c=>currency.format(c/100);
 outputs.forEach((o,k)=>o.textContent=fmt([Math.round(payment*100),total-loan,total][k]));
 if(!body)return;
 const frag=document.createDocumentFragment();
 function row(parent,label,...amounts){
 const tr=document.createElement('tr');
 for(const x of [label,...amounts.map(fmt)]){let td=document.createElement('td');td.textContent=x;tr.append(td)}
 parent.append(tr)
 }
 let open=loan,paid=0;
 for(let k=1;k<=n;k++){
 const remain=k===n?0:!m?loan-Math.round(loan*k/n):Math.min(open,Math.round((m?payment*-Math.expm1(-(n-k)*Math.log1p(m))/m:payment*(n-k))*100));
 const principal=open-remain;
 const next=k===n?total:Math.min(total-remain,Math.max(paid+principal,Math.round(payment*k*100)));
 row(frag,k,open,next-paid,next-paid-principal,principal,remain);
 paid=next;open=remain
 }
 body.append(frag);row(foot,tr('Total|कुल|ਕੁੱਲ'),loan,total,total-loan,loan,0)
}
if(form){form.oninput=emi;form.onsubmit=e=>e.preventDefault()}
let data={days:{'GSTR-1':11,'GSTR-3B':20,TDS:7,MarchTDS:30},extensions:[]},offset=0;
function addMonths(start,n){
 const end=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+n+1,0));
 end.setUTCDate(Math.min(start.getUTCDate(),end.getUTCDate()));return end
}
function deposit(f){
 const fields=f.querySelectorAll('input'),rd=f.parentElement.id==='rd';
 const [principal,rate,time,years,months,days=0]=Array.from(fields,x=>x.valueAsNumber);
 const n=years*12+months, start=new Date(time), end=addMonths(start,n);
 end.setUTCDate(end.getUTCDate()+days);
 const valid=f.checkValidity()&&n+days>0&&n<=1200&&end<=addMonths(start,1200);
 const paid=rd?principal*n:principal;
 let total=0;
 if(valid){
 const q=rate/400;
 if(rd){
 for(let j=1;j<=n;j++) total+=principal*Math.pow(1+q,j/3)
 }else{
 let quarters=Math.floor(n/3);
 while(addMonths(start,3*(quarters+1))<=end)quarters++;
 const extra=(end-addMonths(start,3*quarters))/86400000;
 total=principal*Math.pow(1+q,quarters)*(1+rate/100*extra/365)
 }
 }
 f.querySelectorAll('output').forEach((el,j)=>el.textContent=valid?[money(paid),money(total-paid),money(total),i===2?end.getUTCDate()+' '+punjab(end):end.toLocaleDateString(['en-IN','hi-IN','pa-IN'][i],{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'})][j]:'—')
}
const deposits=document.querySelectorAll('#fd form,#rd form');
for(const f of deposits){
 f.querySelector('input[type=date]').value=new Date(Date.now()+19800000).toISOString().slice(0,10);
 f.oninput=()=>deposit(f);f.onsubmit=e=>e.preventDefault()
}
const interest=$('#interest form');
function calculate(){
 if(!interest)return;
 const [p,r,n]=Array.from(interest.querySelectorAll('input'),x=>x.valueAsNumber),value=p*r*n/1200;
 interest.querySelectorAll('output').forEach((x,j)=>x.textContent=interest.checkValidity()?money(j?p+value:value):'—')
}
if(interest){interest.oninput=calculate;interest.onsubmit=e=>e.preventDefault()}
function render(){
 calculate();
 deposits.forEach(deposit);if(resource)resource.oninput();
 emi();if(query)query.oninput();
 if(!$('#dates'))return;
 const now=new Date(Date.now()+19800000),d=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+offset,1));
 const fmt=x=>i===2?punjab(x):x.toLocaleDateString(['en-IN','hi-IN','pa-IN'][i],{month:'long',year:'numeric',timeZone:'UTC'});
 const year=d.getUTCFullYear(),month=d.getUTCMonth()+1,key=d.toISOString().slice(0,7),today=now.toISOString().slice(0,10),dates=$('#dates'),days=data.days;
 const dateAt=n=>new Date(Date.UTC(year,month-1,n)),monthAt=n=>new Date(Date.UTC(year,month-1+n,1));
 const maxDay=new Date(Date.UTC(year,month,0)).getUTCDate();
 const fy=y=>'FY '+(y-1)+'–'+String(y).slice(-2);
 const periodFor=p=>p==='quarter'?fmt(monthAt(-3))+' – '+fmt(monthAt(-1)):p==='tdsQuarter'?(month===5?fmt(monthAt(-4))+' – '+fmt(monthAt(-2)):fmt(monthAt(-3))+' – '+fmt(monthAt(-1))):p==='half'?fmt(monthAt(-6))+' – '+fmt(monthAt(-1)):p==='fyEnd'?fy(year):fmt(monthAt(-1));
 const formatFull=date=>date.getUTCDate()+' '+fmt(date);
 const validSource=s=>typeof s==='string'&&/^https:\/\/([a-z0-9-]+\.)*(incometaxindia|incometax|egazette|mca|gst|gstcouncil|cbic|cbic-gst|indiacode|epfindia|esic)\.(gov\.in|nic\.in)\//i.test(s);
 $('#month').textContent=fmt(d);if($('#current'))$('#current').hidden=offset===0;
 dates.replaceChildren();
 const items=[];
 const add=(day,name,scope,source,status='')=>{if(Number.isInteger(day)&&day>=1&&day<=maxDay)items.push({day,name,scope,source:validSource(source)?source:null,status})};
 const it='https://www.incometaxindia.gov.in/tax-calendar',gst='https://www.gst.gov.in/';
 add(days['GSTR-1'],'GSTR-1 · Monthly',periodFor(),gst);
 add(days['GSTR-3B'],'GSTR-3B · Monthly',periodFor(),gst);
 add(month===4?days.MarchTDS:days.TDS,tr('TDS · Payment|टीडीएस जमा|ਟੀਡੀਐਸ ਜਮ੍ਹਾਂ'),periodFor()+' · Regular non-government deductors',it);
 if([1,5,7,10].includes(month))add(31,tr('TDS · Quarterly statement|तिमाही टीडीएस रिटर्न|ਤਿਮਾਹੀ ਟੀਡੀਐਸ ਰਿਟਰਨ'),periodFor('tdsQuarter'),key>='2026-07'?'https://www.incometaxindia.gov.in/documents/d/guest/fn-140':it);
 if(month%3===0)add(15,tr('Advance tax · Regular instalment|अग्रिम कर · सामान्य किस्त|ਅਗਾਊਂ ਕਰ · ਆਮ ਕਿਸ਼ਤ'),fy(month<=3?year:year+1),it);
 for(const x of data.recurring||[]){if((!x.months||x.months.includes(month))&&(!x.from||key>=x.from)&&(!x.until||key<=x.until))add(x.day,x.form,periodFor(x.period)+' · '+x.scope,x.source)}
 for(const x of data.annual||[]){if(x.month===month&&(!x.fromYear||year>=x.fromYear))add(x.day,x.form,(x.period?periodFor(x.period)+' · ':'')+x.scope,x.source)}
 for(const x of [...data.extensions,...(data.events||[])]){
  if(!x.scope||!x.form||!validSource(x.source))continue;
  if(x.date?.slice(0,7)===key)add(Number(x.date.slice(8)),x.form,x.scope,x.source,/fee relief/i.test(x.form)?tr('Fee relief|शुल्क राहत|ਫੀਸ ਰਾਹਤ'):'');
  if(x.original?.slice(0,7)===key&&x.extended&&x.original!==x.extended)add(Number(x.original.slice(8)),x.form,x.scope+' · '+tr('Extended to|बढ़ी हुई तारीख|ਵਧੀ ਮਿਤੀ')+' '+formatFull(new Date(x.extended+'T00:00:00Z')),x.source,tr('Original date|मूल तारीख|ਅਸਲ ਮਿਤੀ'));
  if(x.extended?.slice(0,7)===key)add(Number(x.extended.slice(8)),x.form,x.scope+' · '+tr('Originally due|मूल तारीख|ਅਸਲ ਮਿਤੀ')+' '+formatFull(new Date(x.original+'T00:00:00Z')),x.source,tr('Extended deadline|विस्तारित तारीख|ਵਧੀ ਮਿਤੀ'));
 }
 items.sort((a,b)=>a.day-b.day||a.name.localeCompare(b.name));
 let lastDay=0,list;
 for(const x of items){
  if(x.day!==lastDay){
   lastDay=x.day;const group=document.createElement('section');group.className='date-group';
   const header=document.createElement('div');header.className='date-heading';
   const h=document.createElement('h3');h.textContent=formatFull(dateAt(x.day));header.append(h);
   const info=document.createElement('span'),iso=dateAt(x.day).toISOString().slice(0,10),gap=Math.round((dateAt(x.day)-new Date(today+'T00:00:00Z'))/86400000);
   info.className='date-status';info.textContent=dateAt(x.day).toLocaleDateString(['en-IN','hi-IN','pa-IN'][i],{weekday:'short',timeZone:'UTC'})+' · '+(iso<today?tr('Date passed|तारीख बीत गई|ਮਿਤੀ ਲੰਘ ਗਈ'):iso===today?tr('Today|आज|ਅੱਜ'):gap+tr(' days left| दिन शेष| ਦਿਨ ਬਾਕੀ'));header.append(info);
   list=document.createElement('ul');group.append(header,list);dates.append(group);
  }
  const li=document.createElement('li'),title=document.createElement(x.source?'a':'strong');title.textContent=x.name+(x.source?' ↗':'');if(x.source){title.href=x.source;title.target='_blank';title.rel='noopener noreferrer'}li.append(title);
  if(x.status){const badge=document.createElement('span');badge.className='deadline-badge';badge.textContent=x.status;li.append(badge)}
  const detail=document.createElement('p');detail.textContent=x.scope;li.append(detail);list.append(li);
 }

}
if($('#dates')){
 $('#prev').onclick=()=>{offset--;render()};$('#next').onclick=()=>{offset++;render()};$('#month').onclick=()=>{offset=0;render()};if($('#current'))$('#current').onclick=()=>{offset=0;render()};
 async function refresh(){render();try{const r=await fetch('tax-dates.js',{cache:'no-store'});if(r.ok){const o=await r.json();if(o.days&&Array.isArray(o.extensions)){data=o;render()}}}catch{}}
 refresh();setInterval(refresh,900000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
}
render();
})();
