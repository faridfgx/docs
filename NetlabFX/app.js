const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=340,cv=$('#cv');
const IC={
pc:`<defs><linearGradient id="scr" x2="0" y2="1"><stop stop-color="#26384d"/><stop offset="1" stop-color="#101b2a"/></linearGradient><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs><path d="M8 7h32a3 3 0 0 1 3 3v23H5V10a3 3 0 0 1 3-3Z" fill="url(#metal)" stroke="#64748b"/><rect x="8" y="10" width="32" height="20" rx="1.5" fill="url(#scr)"/><path d="M24 30v7m-8 4h16l-2-4H18z" fill="#cbd5e1" stroke="#64748b"/><path d="M11 13h26" stroke="#60a5fa" stroke-width="1.5"/><circle cx="37" cy="33" r="1" fill="#22c55e"/>`,
laptop:`<defs><linearGradient id="lap" x2="0" y2="1"><stop stop-color="#f1f5f9"/><stop offset="1" stop-color="#64748b"/></linearGradient><linearGradient id="lapdeck" x2="0" y2="1"><stop stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs><path d="M12 4h24a3 3 0 0 1 3 3v26H9V7a3 3 0 0 1 3-3Z" fill="url(#lap)" stroke="#475569" stroke-width="1.2"/><rect x="12" y="7" width="24" height="23" rx="1.2" fill="#101d30"/><path d="M14 10h20" stroke="#38bdf8" stroke-width="1.2"/><path d="M9 32h30l8 7H1z" fill="url(#lapdeck)" stroke="#475569" stroke-linejoin="round"/><path d="M13 33.5h22l3.2 3H9.8z" fill="#64748b" opacity=".55"/><g stroke="#e2e8f0" stroke-width=".65" opacity=".95"><path d="M15 34.3h18M13 35.5h22M11 36.7h26"/></g><path d="M19 37.5h10l1 1H18z" fill="#64748b" opacity=".7"/><path d="M1 39h46" stroke="#334155" stroke-width="1"/>`,
switch:`<defs><linearGradient id="sw" x2="0" y2="1"><stop stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs><path d="M5 13h38a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V16a3 3 0 0 1 3-3Z" fill="url(#sw)" stroke="#64748b"/><path d="M7 18h34" stroke="#fff" stroke-width="1.5"/><g fill="#1e293b"><rect x="8" y="24" width="5" height="6" rx="1"/><rect x="15" y="24" width="5" height="6" rx="1"/><rect x="22" y="24" width="5" height="6" rx="1"/><rect x="29" y="24" width="5" height="6" rx="1"/><rect x="36" y="24" width="5" height="6" rx="1"/></g><g fill="#22c55e"><circle cx="10.5" cy="32.5" r="1"/><circle cx="17.5" cy="32.5" r="1"/><circle cx="24.5" cy="32.5" r="1"/><circle cx="31.5" cy="32.5" r="1"/></g>`,
hub:`<defs><linearGradient id="hubg" x2="0" y2="1"><stop stop-color="#f1f5f9"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs><rect x="4" y="15" width="40" height="19" rx="5" fill="url(#hubg)" stroke="#64748b"/><g fill="#1e293b"><rect x="9" y="21" width="6" height="7" rx="1"/><rect x="17" y="21" width="6" height="7" rx="1"/><rect x="25" y="21" width="6" height="7" rx="1"/><rect x="33" y="21" width="6" height="7" rx="1"/></g><g fill="#f59e0b"><circle cx="12" cy="31" r="1"/><circle cx="20" cy="31" r="1"/><circle cx="28" cy="31" r="1"/></g>`,
router:`<defs><linearGradient id="rt" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs><path d="M12 25 8 6m28 19 4-19" stroke="#475569" stroke-width="2.5"/><path d="M5 24h38a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V27a3 3 0 0 1 3-3Z" fill="url(#rt)" stroke="#64748b"/><path d="M15 18a13 13 0 0 1 18 0M19 21a7 7 0 0 1 10 0" fill="none" stroke="#38bdf8" stroke-width="2"/><g fill="#1e293b"><circle cx="11" cy="32" r="1.5"/><circle cx="17" cy="32" r="1.5"/><circle cx="23" cy="32" r="1.5"/></g><circle cx="37" cy="32" r="2" fill="#22c55e"/>`,
printer:`<defs><linearGradient id="pr" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#cbd5e1"/></linearGradient></defs><path d="M13 17V5h22v12" fill="url(#pr)" stroke="#64748b"/><path d="M8 17h32a4 4 0 0 1 4 4v13H4V21a4 4 0 0 1 4-4Z" fill="#94a3b8" stroke="#64748b"/><path d="M13 29h22v14H13z" fill="url(#pr)" stroke="#64748b"/><path d="M17 33h14m-14 4h14" stroke="#94a3b8"/><circle cx="37" cy="23" r="2" fill="#22c55e"/>`,
nprinter:`<defs><linearGradient id="npr" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#cbd5e1"/></linearGradient></defs><path d="M13 17V5h22v12" fill="url(#npr)" stroke="#64748b"/><path d="M8 17h32a4 4 0 0 1 4 4v13H4V21a4 4 0 0 1 4-4Z" fill="#94a3b8" stroke="#64748b"/><path d="M13 29h22v14H13z" fill="url(#npr)" stroke="#64748b"/><path d="M17 33h14m-14 4h14" stroke="#94a3b8"/><circle cx="37" cy="23" r="2" fill="#22c55e"/><path d="M7 13h7" stroke="#38bdf8" stroke-width="2"/>`,
nic:`<defs><linearGradient id="nicg" x2="0" y2="1"><stop stop-color="#fde68a"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs><rect x="17" y="20" width="14" height="23" rx="2" fill="url(#nicg)" stroke="#92400e"/><path d="M21 20v-5h6v5m-4 8h2m-2 4h2" stroke="#fff" stroke-width="1.5"/><path d="M12 12a17 17 0 0 1 24 0M17 17a10 10 0 0 1 14 0" fill="none" stroke="#0ea5e9" stroke-width="2.5"/>`
};
IC.cab_eth='<path d="M15 5h18v16H15z" fill="#cbd5e1" stroke="#64748b"/><path d="M19 21v7m5-7v7m5-7v7M24 28v15" stroke="#64748b" stroke-width="2"/><path d="M19 9h10" stroke="#fff" stroke-width="2"/>';
IC.cab_usb='<path d="M24 41V8m0 0-4 5h8zM24 28l9-6v-4M24 22l-9-5" fill="none" stroke="#64748b" stroke-width="2.5"/><circle cx="24" cy="41" r="3" fill="#94a3b8"/><rect x="30" y="13" width="6" height="5" fill="#cbd5e1" stroke="#64748b"/><circle cx="15" cy="17" r="2.5" fill="#cbd5e1" stroke="#64748b"/>';
IC.net='<path d="M14 36h22a8 8 0 0 0 1-16 11 11 0 0 0-21-2 9 9 0 0 0-2 18z" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/><path d="M18 28h13m-9-5 5 5-5 5" fill="none" stroke="#2563eb" stroke-width="2"/>';
const ico=(t,s)=>`<svg viewBox="0 0 48 48" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${IC[t]||''}</svg>`;
const T={pc:{n:'حاسوب',eth:1,usb:2,h:210},laptop:{n:'محمول',eth:1,usb:2,h:265},switch:{n:'محوّل',eth:8,h:150},hub:{n:'موزّع',eth:4,h:35},router:{n:'راوتر',eth:4,h:25},printer:{n:'طابعة USB',usb:1,h:290},nprinter:{n:'طابعة شبكة',eth:1,h:320},nic:{n:'بطاقة واي فاي',h:180},net:{n:'الإنترنت',eth:1,h:200},bus:{n:'ناقل مشترك',eth:999,h:0}};
const INFO={pc:'حاسوب مكتبي: جهاز طرفي يرسل البيانات ويستقبلها. له منفذ إيثرنت واحد ويحتاج بطاقة واي فاي ليتصل لاسلكياً.',laptop:'حاسوب محمول له منفذ إيثرنت وبطاقة واي فاي مدمجة، فيتصل بكبل أو لاسلكياً.',switch:'المحوّل يجمع أجهزة كثيرة في شبكة واحدة. يتعلم عنوان MAC لكل جهاز والمنفذ الذي يقف خلفه (جدول MAC: حدّد المحوّل بعد Ping لتراه) ثم يرسل إلى المنفذ الصحيح فقط. وإن لم يعرف الوجهة، أو كان الإرسال بثّاً مثل ARP، أرسل إلى كل المنافذ.',hub:'الموزّع ينسخ كل إشارة إلى جميع منافذه، فيستقبل الجميع كل شيء: بطيء وأقل خصوصية. حلّت المحوّلات محله.',router:'الراوتر يربط شبكتك بشبكات أخرى كالإنترنت. وهو خادم DHCP يمنح كل جهاز عنوان IP، ويبثّ الواي فاي باسم (SSID) وكلمة مرور. لكل راوتر شبكته الخاصة (192.168.x.0): جهازان في شبكتين مختلفتين لا يتخاطبان إلا عبر راوتر.',printer:'طابعة موصولة بكبل USB بحاسوب واحد؛ لا يستخدمها غيره.',nprinter:'طابعة لها منفذ شبكة وعنوان IP خاص؛ يطبع عليها أي حاسوب في الشبكة دون كبل USB.',nic:'بطاقة واي فاي: محوّل صغير يضيف الواي فاي للحاسوب المكتبي. اسحبها فوق الحاسوب لتركيبها.',net:'الإنترنت: شبكة خارجية (عنوانها 8.8.8.8). لا تصلها إلا عبر راوتر.',bus:'وسط نقل مشترك افتراضي لتمثيل كبل Bus؛ لا يظهر كجهاز مستقل.'},ST={on:'متصل',lim:'محدود، بلا DHCP',off:'غير متصل'};const NM={pc:['Ordinateur de bureau','Desktop PC'],laptop:['Ordinateur portable','Laptop'],switch:['Commutateur (switch)','Switch'],hub:['Concentrateur (hub)','Hub'],router:['Routeur','Router'],printer:['Imprimante USB','USB printer'],nprinter:['Imprimante réseau','Network printer'],nic:['Carte Wi-Fi','Wi-Fi card'],net:['Internet','Internet'],bus:['Câble principal du bus','Bus backbone']};const CAB={eth:{n:'كبل إيثرنت',h:215,s:85,i:'كبل إيثرنت (RJ45): يوصل الحاسوب والمحمول والمحوّل والموزّع والراوتر وطابعة الشبكة. اخترته ثم اضغط جهازين لتوصيلهما.'},usb:{n:'كبل USB',h:215,s:12,i:'كبل USB: يوصل طابعة USB بحاسوب واحد فقط؛ لا يعبر الشبكة.'}};let ctype='eth',free=false,dkd=null,dka='',winStart=false,dkMax=false,deskSelected='',D=[],L=[],uid=1,sel=null,mode='sel',pend=null,hot=[],lg=[],nums={},lv=0,done=[],ev={},gOn=true,kf=null;let topologyMode=false,topologyType='bus',topologyBusId=null,topologyBroken=false;
const get=id=>D.find(d=>d.id===id),isInfra=d=>d.t=='switch'||d.t=='hub'||d.t=='router'||d.t=='bus'||(topologyType=='ring'&&L.some(l=>l.topo&&(l.a==d.id||l.b==d.id))),canWifi=d=>d.t=='laptop'||(d.t=='pc'&&d.nic);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const deg=(id,k)=>L.filter(l=>l.k==k&&(l.a==id||l.b==id)).length;
function log(m,c){lg.push({m,c:c||'',t:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'})});if(lg.length>60)lg.shift();const e=$('#log');e.innerHTML=lg.map(x=>`<div class="${x.c}"><i>${x.t}</i>${esc(x.m)}</div>`).join('');e.scrollTop=1e9}
let tt;function toast(m,ok){if($('#co'))co(m);const e=$('#toast');let why='';if(!ok){if(/كبل|رابط|اتصال|غير متصل/.test(m))why='\nالتفسير: تحقق من توصيل الجهازين ونوع الكبل أو حالة Wi-Fi.';else if(/IP|عنوان|قناع|بوابة|169\.254/.test(m))why='\nالتفسير: راجع عنوان IP وقناع الشبكة والبوابة، وتأكد من عدم تكرار العنوان.';else if(/كلمة مرور|password/.test(m))why='\nالتفسير: تحقق من كلمة المرور وإعدادات الأمان ثم حاول مجدداً.';else if(/Ping|مهلة|ردود|جهاز بهذا العنوان/.test(m))why='\nالتفسير: افحص الاتصال أولاً، ثم إعدادات IP، ثم المسار إلى الجهاز الهدف.';else why='\nالتفسير: اقرأ رسالة الخطأ، وافحص الإعداد المرتبط بالعملية ثم أعد المحاولة.'}e.textContent=m+why;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),ok?3600:5200);log(m,ok?'ok':'bad')}
const edges=()=>[...L.filter(e=>!(topologyBroken&&e.topo)),...D.filter(d=>d.w).map(d=>({id:'w'+d.id,a:d.id,b:d.w,k:'wifi'}))];
const l3=e=>{const A=get(e.a),B=get(e.b);return(A.t=='router'&&(B.t=='router'||B.t=='net'))||(A.t=='net'&&B.t=='router')};
function bfs(a){const E=edges().filter(e=>e.k!='usb'&&!l3(e)&&get(e.a)?.on!==false&&get(e.b)?.on!==false),prev=new Map([[a,null]]),q=[a];
while(q.length){const n=q.shift();if(n!=a&&!isInfra(get(n)))continue;for(const e of E){const m=e.a==n?e.b:e.b==n?e.a:null;if(m!=null&&!prev.has(m)){prev.set(m,n);q.push(m)}}}return prev}
function pth(prev,b){if(!prev.has(b))return null;const p=[];for(let n=b;n!=null;n=prev.get(n))p.push(n);return p.reverse()}
function compute(){
D.filter(d=>d.t=='router').forEach(r=>{if(r.dhcp===undefined)r.dhcp=true;if(!r.poolStart)r.poolStart=10;if(!r.poolEnd)r.poolEnd=200;if(!r.lease)r.lease=24;if(!r.channel)r.channel='auto';if(!r.security)r.security='WPA2-Personal';if(r.firewall===undefined)r.firewall=true;if(r.guest===undefined)r.guest=false});
D.forEach(d=>{d.wifiProfiles=d.wifiProfiles||{};if(!d.w){const r=D.find(x=>x.t=='router'&&x.on!==false&&x.wifi&&d.wifiProfiles[x.id]===x.pw&&canWifi(d)&&dist(d,x)<=R);if(r){d.w=r.id;log(`${d.name}: أُعيد الاتصال تلقائياً بشبكة «${r.ssid}»`,'ok')}}if(d.w){const r=get(d.w);if(!r||r.on===false||!r.wifi||dist(d,r)>R){log(`فقد ${d.name} إشارة الواي فاي`,'bad');d.w=null}}});
const rs=D.filter(d=>d.t=='router'),E=edges(),used=new Set(rs.map(r=>r.sn).filter(Boolean));
rs.forEach(r=>{if(!r.sn){let n=1;while(used.has(n))n++;r.sn=n;used.add(n)}r.sub='192.168.'+r.sn;
r.dup=rs.find(x=>bfs(r.id).has(x.id))!=r;if(!r.dup){r.ip=r.sub+'.1';r.mask='255.255.255.0';r.dupl=0}});
D.forEach(d=>{d.st='off';d.gw=null;d.dns=null;d.dns2=null;d.cf=false;
if(d.t=='net'){d.st='on';d.ip='8.8.8.8';d.mask=null;return}
 if(d.t=='router'&&!d.dup){d.st=d.on===false?'off':'on';return}
if(d.t=='switch'||d.t=='hub'||d.t=='printer'||d.t=='bus'){d.ip=null;d.mask=null;return}
 const P=rs.find(r=>r.on!==false&&r.dhcp!==false&&bfs(d.id).has(r.id)),lk=E.some(e=>e.k!='usb'&&(e.a==d.id||e.b==d.id)),c=d.cfg;
 if(d.t=='router'){d.st=d.on===false?'off':'on';if(!d.dupl){d.dupl=1;log(` ${d.name} في الشبكة نفسها مع راوتر آخر: صار مجرد عميل DHCP (مثل نقطة وصول). لربط شبكتين صِل الراوترين بكبل مباشر.`,'bad')}}
 if(c&&c.m=='static'&&lk&&ipn(c.ip)!=null){d.ip=c.ip;d.mask=c.mask;d.gw=c.gw||null;d.dns=c.dns||null;d.dns2=c.dns2||null;d.st='on'}
else if(P){P.ls=P.ls||{};if(!P.ls[d.id]){let n=Math.max(P.poolStart||10,(P.nx||0)+1);while(n<=(P.poolEnd||200)&&D.some(x=>x.id!=d.id&&x.ip==P.sub+'.'+n))n++;if(n>(P.poolEnd||200)){d.ip='169.254.1.'+(d.ap||(d.ap=apn=apn%240+1)+9);d.mask='255.255.0.0';d.st='lim';return}P.nx=n;P.ls[d.id]=n;log(`DHCP: أعطى ${P.name} العنوان ${P.sub}.${n} إلى ${d.name}`,'ok')}d.ip=`${P.sub}.${P.ls[d.id]}`;d.mask='255.255.255.0';d.gw=P.ip;d.dns=P.ip;d.st='on'}
else if(lk){d.ap=d.ap||(apn=apn%240+1);d.ip='169.254.1.'+(d.ap+9);d.mask='255.255.0.0';d.st='lim'}
else{d.ip=null;d.mask=null}});
const g={};D.forEach(d=>{if(d.ip&&d.t!='net'){const k=Math.min(...bfs(d.id).keys())+'|'+d.ip;(g[k]=g[k]||[]).push(d)}});
Object.values(g).forEach(a=>{if(a.length>1)a.forEach(x=>{x.cf=true;if(x.t!='router'&&x.st=='on')x.st='lim'})});
D.forEach(d=>{if(d.cf&&!d.cfl){log(` تعارض IP: العنوان ${d.ip} مستخدم في أكثر من جهاز (${d.name} وغيره)`,'bad');d.cfl=1}else if(!d.cf)d.cfl=0});
const sg=E.map(e=>e.id+':'+e.a+'-'+e.b).join()+'|'+D.filter(d=>d.ip).map(d=>d.id+'='+d.ip).join();
if(sg!==sig){sig=sg;D.forEach(d=>{d.arp={};if(d.mt)d.mt={}})}}
function mk(t,x,y){const d={id:uid++,t,x,y,name:T[t].n+' '+(nums[t]=(nums[t]||0)+1)};d.mac=mac(d.id);if(t=='pc'||t=='laptop'){d.wg='WORKGROUP';d.disc=false;d.fps=false;d.pps=true;d.acc=[{u:'student',p:'student123'}];d.txtFiles={'ملاحظات.txt':'Welcome to NetLab.\nThis is a plain text document.\nYou can edit this file and print it.'};d.fo=[{n:'المستندات',f:['ملاحظات.txt'],sh:null}]}if(t=='router'){d.ssid='NetLab-'+d.id;d.pw=rp(8);d.ap=rp(8);d.au='admin';d.wifi=true;d.def={ssid:d.ssid,pw:d.pw,ap:d.ap}}D.push(d);return d}
function link(a,b,kind){const A=get(a),B=get(b);if(a==b)return;
if(L.some(l=>(l.a==a&&l.b==b)||(l.a==b&&l.b==a)))return toast('هذان الجهازان موصولان بالفعل');
const usb=A.t=='printer'||B.t=='printer';
if(kind=='eth'&&usb)return toast('طابعة USB لا تُوصل بكبل إيثرنت: اختر «كبل USB» من الصندوق');
if(kind=='usb'&&!usb)return toast('كبل USB يوصل طابعة USB بحاسوب فقط. لباقي الأجهزة اختر «كبل إيثرنت»');
if(usb){const o=A.t=='printer'?B:A;if(A.t==B.t||!(o.t=='pc'||o.t=='laptop'))return toast('طابعة USB تُوصل بحاسوب أو محمول فقط')}
const k=usb?'usb':'eth';
for(const d of[A,B])if(cap(d,k)<=deg(d.id,k))return toast(`لا يوجد منفذ ${usb?'USB':'إيثرنت'} حر في ${d.name}`);
L.push({id:uid++,a,b,k});log(`كبل ${usb?'USB':'إيثرنت '+((A.t=='switch'||A.t=='hub')==(B.t=='switch'||B.t=='hub')?'متقاطع (Crossover)':'مستقيم (Straight)')}: ${A.name} ⇄ ${B.name}${usb?'':' · الأجهزة الحديثة تضبط نوع الكبل تلقائياً (Auto-MDI-X)'}`,'ok')}
function internetReachable(d){if(!d)return false;if(d.t=='net')return true;if(d.t=='router')return !d.dup&&L.some(l=>l.k=='eth'&&((l.a==d.id&&get(l.b)?.t=='net')||(l.b==d.id&&get(l.a)?.t=='net')));if(!ends(d)||d.on===false||!d.ip)return false;const n=D.find(x=>x.t=='net');return !!(n&&!reach(d,n).e)}
function netDot(d){if(d.on===false||d.st=='off')return 'red';return internetReachable(d)?'green':'yellow'}
function netLabel(d){return netDot(d)=='green'?'متصل بالشبكة والإنترنت':netDot(d)=='yellow'?'متصل بالشبكة دون إنترنت':'غير متصل بالشبكة'}
function nodes(){$('#nodes').innerHTML=D.filter(d=>!d.hidden).map(d=>`<div class="node${sel==d.id?' sel':''}${pend==d.id?' pend':''}${d.on===false?' pwoff':''}" data-id="${d.id}" data-t="${d.t}" tabindex="0" role="button" aria-label="${esc(d.name)}, ${T[d.t].n}${d.ip?', IP '+d.ip:''}${ends(d)?(d.on===false?', مطفأ':', يعمل'):''}${d.t!='printer'&&!isInfra(d)||d.t=='router'?', '+ST[d.st]:''}" style="left:${d.x}px;top:${d.y}px;--c:hsl(${T[d.t].h} 85% 60%)"><div class="ic">${ico(d.t,40)}${d.nic?'<b class="bdg">NIC</b>':''}${d.w?'<b class="bdg w">Wi-Fi</b>':''}${ends(d)?`<span class="power-state ${d.on===false?'off':'on'}" title="${d.on===false?'Powered off':'Powered on'}">${d.on===false?'Off':'On'}</span>`:''}${d.t!='printer'&&!isInfra(d)||d.t=='router'?`<span class="dot ${netDot(d)}" title="${netLabel(d)}">${{green:'●',yellow:'●',red:'×'}[netDot(d)]}</span>`:''}</div><div class="nm">${esc(d.name)}</div><div class="ip">${d.t=='router'&&!d.wifi?'الواي فاي متوقف':(d.cf?' ':'')+(d.ip||(d.t=='printer'?'USB':d.st=='off'&&d.t!='switch'&&d.t!='hub'?'بلا رابط':''))}</div></div>`).join('')}
function lines(){let h='';const r=get(sel);
if(r&&r.t=='router'&&r.wifi)h+=`<circle cx="${r.x}" cy="${r.y}" r="${R}" class="rng"/>`;
for(const e of [...L,...D.filter(d=>d.w).map(d=>({id:'w'+d.id,a:d.id,b:d.w,k:'wifi'}))]){const A=get(e.a),B=get(e.b);if(!A||!B)continue;if(e.topo&&topologyType=='bus')continue;const k=e.id?e.a+'-'+e.b:e.a+'-'+e.b,k2=e.b+'-'+e.a,p=`x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}"`;
h+=`<line ${p} class="lk ${e.k}${hot.includes(k)||hot.includes(k2)?' hot':''}"/><line ${p} class="hit" onclick="rmL('${e.id}')"><title>اضغط للفصل</title></line>`}
if(topologyType=='bus'&&topologyBusId){const B=get(topologyBusId),ds=D.filter(d=>ends(d)&&L.some(l=>l.topo&&l.b==B.id&&l.a==d.id));if(B&&ds.length){const x1=24,x2=Math.max(x1+100,cv.clientWidth-24),y=B.y;h+=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="lk busback${topologyBroken?' busBroken':''}"/>`;h+=`<circle cx="${x1}" cy="${y}" r="6" fill="#d97706"/><circle cx="${x2}" cy="${y}" r="6" fill="#d97706"/>`;ds.forEach(d=>{const y1=d.y<y?d.y+35:d.y-35;h+=`<line x1="${d.x}" y1="${y}" x2="${d.x}" y2="${y1}" class="lk busTap${topologyBroken?' busBroken':''}"/>`});h+=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="hit busHit" onclick="breakBus()"><title>اضغط لمحاكاة قطع الكبل الرئيسي</title></line>`}}
$('#ln').innerHTML=h}
function openInfo(id){sel=id;render();const d=get(id);if(!d)return;const box=$('#info');box.querySelector('.in').innerHTML=`<div class="dkt"><b>${esc(d.name)} · ${T[d.t].n}</b><button onclick="$('#info').hidden=true" aria-label="إغلاق">✕</button></div><div class="dkc">${$('#ib').innerHTML}</div>`;box.hidden=false}
function row(a,b){return `<span>${a}</span><span>${esc(b)}</span>`}
function ins(){const d=get(sel),e=$('#ib');
if(!d){e.innerHTML=`<h4 style="margin-top:0">كيف تبني شبكة</h4><ol class="guide"><li><b>اسحب</b> الأجهزة من الصندوق إلى لوحة العمل.</li><li>اختر كبل إيثرنت أو USB ثم اضغط جهازين لإضافة كبل واحد؛ يعود تلقائياً إلى التحريك بعد 10 ثوانٍ.</li><li>انقر نقراً مزدوجاً على أي مكوّن لعرض معلوماته، وعلى الحاسوب لفتح سطح المكتب التفاعلي.</li><li>للواي فاي: افتح سطح مكتب المحمول ← واي فاي ← اختر الشبكة (كلمة المرور على ملصق الراوتر).</li><li>الحاسوب المكتبي يحتاج <b>بطاقة واي فاي</b> تُسحب فوقه.</li><li>اختر حاسوباً وافتح <b>سطح المكتب</b> لتجرّب الواي فاي والمتصفح وPing والطباعة.</li></ol><div class="note">اضغط كبلاً لفصله. أخضر: متصل. برتقالي: متصل بلا DHCP.<br><span style="color:var(--ac)">━ إيثرنت</span> · <span style="color:var(--mu)">┅ USB</span> · <span style="color:#a855f7">╌ واي فاي</span><br><span style=\"color:#22c55e\">●</span> حاسوب يعمل · <span style=\"color:#ef4444\">●</span> حاسوب مطفأ</div>`;return}
const st=ST[d.st];
let h=`<div class="ih" style="--c:hsl(${T[d.t].h} 85% 60%)"><span class="ic">${ico(d.t,38)}</span><div><input value="${esc(d.name)}" onchange="ren(this.value)" aria-label="اسم الجهاز"><small>${T[d.t].n}</small><small dir="ltr" style="display:block">${NM[d.t][0]} · ${NM[d.t][1]}</small></div></div><div class="note">${INFO[d.t]}</div><div class="row"><button onclick="showImg('${d.t}')"> عرض الصورة</button></div><div class="kv">`;
h+=row('العربية',T[d.t].n)+row('Français',NM[d.t][0])+row('English',NM[d.t][1]);if(d.t=='pc'||d.t=='laptop')h+=`<div class="stk"><b>الحساب المحلي الافتراضي</b><br>Username: <code>student</code><br>Password: <code>student123</code></div>`;h+=`</div><div class="row"><button onclick="togMore()" aria-expanded="${!!d.more}">${d.more?'▲ إخفاء المعلومات':' عرض المعلومات'}</button></div>`;if(d.more){h+='<div class="kv">';if(d.ip)h+=row('عنوان IP',d.ip);if(d.mask)h+=row('قناع الشبكة',d.mask);if(d.gw)h+=row('البوابة',d.gw);if(d.cfg&&d.cfg.m=='static')h+=row('الإعداد','يدوي (Static)');if(d.mac&&d.t!='hub'&&d.t!='net'&&d.t!='printer')h+=row('MAC',d.mac);
if(d.t!='printer'&&!isInfra(d)||d.t=='router')h+=row('حالة الشبكة',netLabel(d));
if(ends(d))h+=row('الطاقة',d.on===false?'مطفأ':'يعمل')+row('مجموعة العمل',wgOf(d));if(cap(d,'eth'))h+=row('منافذ الإيثرنت',`${deg(d.id,'eth')} / ${cap(d,'eth')} مستخدم`);
if(cap(d,'usb'))h+=row('منافذ USB',`${deg(d.id,'usb')} / ${cap(d,'usb')} مستخدم`);
h+='</div>'}const cs=edges().filter(e=>e.a==d.id||e.b==d.id);if(cs.length)h+='<h4>الاتصالات</h4>'+cs.map(e=>{const o=get(e.a==d.id?e.b:e.a);return `<div class='ap' style='cursor:default'><span>${{eth:'إيثرنت',usb:'USB',wifi:'واي فاي'}[e.k]} إلى ${esc(o.name)}</span><button onclick="rmL('${e.id}')" aria-label="فصل ${esc(o.name)}">فصل</button></div>`}).join('');
if(d.cf)h+=`<div class="err"> تعارض عناوين IP: ${esc(d.ip)} مستخدم في جهاز آخر داخل الشبكة نفسها. غيّر أحدهما.</div>`;if(d.t=='router'&&d.dup)h+='<div class="err"> يوجد راوتر آخر يعمل خادم DHCP في هذه الشبكة، فصار هذا الراوتر عميلاً فقط. لربط شبكتين مستقلتين صِل الراوترين بكبل مباشر.</div>';if(d.t=='switch')h+=swUI(d)+mtUI(d);if(d.t=='printer'||d.t=='nprinter')h+=plUI(d);if(d.t=='router'){const n=D.filter(x=>x.w==d.id).length,f=d.def;h+=`<div class="stk"><b>ملصق على الراوتر</b><br>واي فاي: <code>${esc(f.ssid)}</code> · كلمة المرور: <code>${f.pw}</code><br>الإدارة: <code>http://${d.ip}</code><br>المستخدم: <code>admin</code> · كلمة المرور: <code>${f.ap}</code></div><div class="note">للإعداد افتح متصفح حاسوب موصول وادخل العنوان أعلاه. أجهزة لاسلكية: ${n} · الواي فاي: ${d.wifi?'يعمل':'متوقف'}</div><div class="row"><button class="danger" id="rst" onpointerdown="rstDown()" onpointerup="rstUp()" onpointerleave="rstUp()" onkeydown="if(event.key=='Enter'&&!event.repeat)rstDown()" onkeyup="rstUp()"> زر إعادة الضبط (اضغط مطولاً)</button></div>`}
if(d.t=='pc'||d.t=='laptop')h+=`<h4>الطاقة وسطح المكتب</h4><div class="row"><button class="pri" onclick="${d.on===false?`togPower(${d.id})`:`openDk(${d.id})`}">${d.on===false?'⏻ تشغيل الحاسوب':' عرض سطح المكتب'}</button>${d.on!==false?`<button class="danger" onclick="togPower(${d.id})">⏻ إيقاف التشغيل</button>`:''}${d.t=='pc'&&d.nic?`<button onclick="nicOff()">إزالة بطاقة الواي فاي</button>`:''}</div>`;
h+=`<div class="row" style="margin-top:18px"><button class="danger" onclick="rm()">حذف الجهاز</button></div>`;e.innerHTML=h}
const q=t=>D.filter(d=>d.t==t),ends=d=>d.t=='pc'||d.t=='laptop',P=t=>`#pal [data-t=${t}]`,N=t=>`.node[data-t=${t}]`,typ=l=>[get(l.a).t,get(l.b).t],cab=(s,k)=>()=>mode=='cab'&&ctype==(k||'eth')?s:`#pal [data-cab=${k||'eth'}]`,tp=()=>$('#pt')?'#pt':$('#dk:not([hidden])')?'#dk [data-a=cmd]':`#ib .dkb,${N('pc')},${N('laptop')}`,pr=()=>$('#dk [onclick^=doPrint]')?'#dk [onclick^=doPrint]':$('#dk:not([hidden])')?'#dk [data-a=prn]':`#ib .dkb,${N('pc')},${N('laptop')}`;
let sig='',apn=0;
const cap=(d,k)=>d.t=='bus'&&k=='eth'?999:(topologyMode&&topologyType=='ring'&&ends(d)&&k=='eth'?2:(k=='eth'&&d.ports?d.ports:(T[d.t]?.[k]||0)));
const mac=id=>{const h=id.toString(16).padStart(4,'0').toUpperCase();return`02:4E:4C:00:${h.slice(0,2)}:${h.slice(2)}`};
const ipn=s=>{const p=String(s==null?'':s).trim().split('.');if(p.length!=4||p.some(x=>!/^\d{1,3}$/.test(x)||+x>255))return null;return((+p[0]<<24)|(+p[1]<<16)|(+p[2]<<8)|+p[3])>>>0};
const maskOk=s=>{const n=ipn(s);if(n==null||n==0||n==0xFFFFFFFF)return false;const i=(~n)>>>0;return(i&(i+1))==0};
const same=(a,m,b)=>{a=ipn(a);b=ipn(b);m=ipn(m);return a!=null&&b!=null&&m!=null&&((a&m)>>>0)==((b&m)>>>0)};
const pn=(sw,id)=>L.filter(l=>l.k=='eth'&&(l.a==sw.id||l.b==sw.id)).findIndex(l=>l.a==id||l.b==id)+1;
function swUI(d){const c=cap(d,'eth');return `<h4>نوع المحوّل</h4><div class="row"><select aria-label="عدد منافذ المحوّل" onchange="setPorts(this.value)">${[5,8,16,24].map(n=>`<option value="${n}" ${n==c?'selected':''}>${n} منافذ</option>`).join('')}</select></div><div class="note">غيّر عدد منافذ المحوّل: 5 أو 8 أو 16 أو 24. لا يمكن تصغيره دون عدد الكبلات الموصولة به.</div>`}
function setPorts(v){const d=d0();v=+v;const u=deg(d.id,'eth');if(u>v){toast(`${d.name}: ${u} كبلات موصولة. افصل ${u-v} منها قبل اختيار ${v} منافذ`);return render()}d.ports=v;log(`${d.name}: صار المحوّل بـ ${v} منفذاً`,'ok');render()}
function togMore(){const d=d0();d.more=!d.more;render()}
function mtUI(sw){const e=Object.entries(sw.mt||{}).filter(([m,id])=>get(id));
return `<h4>جدول MAC للمحوّل</h4>${e.length?`<div class="note" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;font-size:11.5px">${e.map(([m,id])=>`${m} → Port ${pn(sw,id)} (${esc(get(id).name)})`).join('<br>')}</div>`:'<div class="note">فارغ: لم يتعلم المحوّل أي عنوان بعد. أجرِ Ping بين جهازين متصلين به ثم حدّده من جديد.</div>'}<div class="note">كل إطار يمر بالمحوّل يكشف عنوان MAC المرسل والمنفذ الذي جاء منه، فيتعلمه. بعدها يرسل إلى ذلك المنفذ فقط. أما البثّ (ARP) أو العنوان المجهول فيُرسَل إلى كل المنافذ (وميض برتقالي). يُمسح الجدول عند تغيير الكبلات (تبسيط).</div>`}
function segs(p){const s=[];let c=[];p.forEach((id,i)=>{c.push(id);if(i>0&&i<p.length-1&&get(id).t=='router'){s.push(c);c=[id]}});s.push(c);return s}
function l2learn(p){let fl=0;segs(p.filter(i=>get(i).t!='net')).forEach(s=>{if(s.length<2)return;const A=get(s[0]),B=get(s[s.length-1]);A.arp=A.arp||{};B.arp=B.arp||{};
if(A.ip&&B.ip&&A.arp[B.ip]!=B.mac){A.arp[B.ip]=B.mac;B.arp[A.ip]=A.mac;fl=1}
s.forEach((id,i)=>{const n=get(id);if(n.t=='switch'){n.mt=n.mt||{};n.mt[A.mac]=s[i-1];n.mt[B.mac]=s[i+1]}})});return fl}
function reach(a,b){
if(a.on===false)return{e:'aoff'};if(b.on===false)return{e:'boff'};if(!a.ip)return{e:'noip'};
const da=bfs(a.id);
if(b.t!='net'&&same(a.ip,a.mask,b.ip)){const p=pth(da,b.id);return p?{p}:{e:'nol2'}}
const isR=a.t=='router'&&!a.dup;
if(!isR&&!a.gw)return{e:'nogw'};
const R=isR?a:D.find(r=>r.t=='router'&&r.ip==a.gw&&da.has(r.id));
if(!R)return{e:'badgw'};
const lk=(x,y)=>L.some(l=>l.k=='eth'&&((l.a==x&&l.b==y)||(l.a==y&&l.b==x)));
const goal=r=>b.t=='net'?lk(r.id,b.id):(!r.dup&&same(r.ip,'255.255.255.0',b.ip)&&bfs(r.id).has(b.id));
const prev=new Map([[R.id,null]]),q=[R.id];let T=null;
while(q.length){const n=q.shift();if(goal(get(n))){T=n;break}
L.forEach(l=>{if(l.k!='eth')return;const o=l.a==n?l.b:l.b==n?l.a:null;if(o!=null&&get(o).t=='router'&&!prev.has(o)){prev.set(o,n);q.push(o)}})}
if(T==null)return{e:'nort'};
let p=pth(da,R.id).concat(pth(prev,T).slice(1));
if(b.t=='net')p.push(b.id);else p=p.concat(pth(bfs(T),b.id).slice(1));
return{p}}
function pingErr(d,t,e){return({
aoff:`${d.name}: الجهاز مطفأ`,
boff:`Ping ${t.ip}: انتهت المهلة (Request timed out). قد يكون ${t.name} مطفأً أو منقطعاً`,
noip:`${d.name}: لا يوجد رابط (لا كبل ولا واي فاي)`,
nol2:`Ping ${t.ip}: الوجهة تقع في شبكتك حسب القناع، لكن لا يوجد مسار فعلي. افحص الكبلات أو الواي فاي`,
nogw:t.t=='net'?(d.st=='lim'?'لا DHCP ولا بوابة: وصّل الراوتر':'لا بوابة: لا يُبلغ الإنترنت إلا عبر راوتر'):`Ping ${t.ip}: الوجهة خارج شبكتك (${d.ip} / ${d.mask}) ولا توجد بوابة مضبوطة`,
badgw:`Ping ${t.ip}: الوجهة خارج شبكتك والبوابة ${d.gw} لا تردّ: ليست راوتراً في شبكتك. راجع عنوان البوابة`,
nort:t.t=='net'?'الراوتر لا يملك طريقاً إلى الإنترنت: وصّل «الإنترنت» بالراوتر':`Ping ${t.ip}: الراوتر لا يعرف طريقاً إلى تلك الشبكة. صِل الراوترين بكبل مباشر`})[e]}
function setCfg(m){const d=d0();if(m=='dhcp'){d.cfg={m:'dhcp'};log(`${d.name}: عاد إلى العنوان التلقائي (DHCP)`)}
else{const c=d.cfg&&d.cfg.m=='static'?d.cfg:{ip:d.ip||'192.168.1.50',mask:d.mask||'255.255.255.0',gw:d.gw||'',dns:d.dns||'',dns2:d.dns2||''};d.cfg={m:'static',ip:c.ip,mask:c.mask,gw:c.gw,dns:c.dns||'',dns2:c.dns2||''};log(`${d.name}: عنوان يدوي: عدّل IP والقناع والبوابة وDNS ثم احفظ`)}render()}
function saveIp(){const d=d0(),ip=$('#si').value.trim(),m=$('#sm').value.trim(),g=$('#sg').value.trim(),dns=$('#sdns').value.trim(),dns2=$('#sdns2').value.trim();
if(ipn(ip)==null)return toast('عنوان IP غير صالح: أربعة أرقام بين 0 و255 تفصلها نقاط');
if(!maskOk(m))return toast('قناع الشبكة غير صالح: مثل 255.255.255.0');
if(g&&ipn(g)==null)return toast('عنوان البوابة غير صالح');
 if(dns&&ipn(dns)==null)return toast('عنوان DNS المفضّل غير صالح');if(dns2&&ipn(dns2)==null)return toast('عنوان DNS البديل غير صالح');
 d.cfg={m:'static',ip,mask:m,gw:g,dns,dns2};log(`${d.name}: إعداد IPv4 يدوي ${ip} / DNS ${dns||'تلقائي'}`,'ok');render()}
function ipUI(d){const c=d.cfg&&d.cfg.m=='static'?d.cfg:null;
let h=`<div class="row" style="margin-top:0"><button class="${c?'':'on'}" onclick="setCfg('dhcp')">تلقائي (DHCP)</button><button class="${c?'on':''}" onclick="setCfg('static')">يدوي (Static)</button></div>`;
 if(c)h+=`<label style="display:block;margin-top:8px">عنوان IP</label><input id="si" dir="ltr" value="${esc(c.ip)}" placeholder="192.168.1.50"><label style="display:block;margin-top:6px">قناع الشبكة (Subnet mask)</label><input id="sm" dir="ltr" value="${esc(c.mask)}" placeholder="255.255.255.0"><label style="display:block;margin-top:6px">البوابة (Gateway)</label><input id="sg" dir="ltr" value="${esc(c.gw||'')}" placeholder="192.168.1.1"><label style="display:block;margin-top:6px">DNS المفضّل</label><input id="sdns" dir="ltr" value="${esc(c.dns||'')}" placeholder="فارغ = من DHCP"><label style="display:block;margin-top:6px">DNS البديل</label><input id="sdns2" dir="ltr" value="${esc(c.dns2||'')}" placeholder="اختياري"><div class="row"><button class="pri" onclick="saveIp()">حفظ</button></div>`;
 else h+=`<div class="kv" dir="ltr">${row('IP',d.ip||'—')}${row('Mask',d.mask||'—')}${row('Gateway',d.gw||'—')}${row('DNS',d.dns||'—')}${row('MAC',d.mac)}</div>`;
return h+'<div class="note">القناع يحدّد أي العناوين «داخل شبكتك» فتُرسَل لها مباشرة، وأيّها «خارجها» فتُرسَل إلى البوابة. مثال: 192.168.1.10 مع 255.255.255.0 يعدّ 192.168.1.x فقط محلية. في الوضع اليدوي أنت المسؤول عن عنوان فريد وقناع وبوابة صحيحين.</div>'}
const ip0=()=>$('#dk:not([hidden])')?'#dk [data-a=ip]':`#ib .dkb,${N('pc')},${N('laptop')}`;
function courseQuiz(key,prompt,choices,answer,why){return{t:'أجب عن السؤال القصير',quiz:{key,prompt,choices,answer,why},ok:()=>!!ev.courseQuiz&&ev.courseQuiz[key]===answer,hl:()=>null,w:why}}
function answerCourse(key,choice){ev.courseQuiz=ev.courseQuiz||{};ev.courseQuiz[key]=choice;render()}
const COURSE_MIS=[
{n:'ما هي الشبكة وLAN؟',lv:'أساس',g:'افهم معنى الشبكة والشبكة المحلية، ثم صِل حاسوبين واختبر الاتصال بينهما.',k:'الشبكة أجهزة متصلة لتبادل البيانات أو الموارد. LAN شبكة محلية تربط أجهزة قريبة مثل أجهزة المنزل أو الصف.',s:[
courseQuiz('network-definition','أي وصف يشرح الشبكة بأبسط صورة؟',['أجهزة متصلة لتبادل البيانات أو الموارد','جهاز واحد يعمل دون اتصال','الإنترنت فقط'],0,'يمكن أن تكون الشبكة محلية ولا تحتاج إلى إنترنت.'),
{t:'أضف محوّلاً (Switch) إلى مساحة العمل',ok:()=>q('switch').length>0,hl:()=>P('switch'),w:'المحوّل يوفّر نقطة اتصال مركزية لأجهزة الشبكة السلكية.'},
{t:'أضف حاسوبين (Ordinateur / Computer)',ok:()=>D.filter(ends).length>=2,hl:()=>P('pc'),w:'الحواسيب أجهزة طرفية (End devices) ترسل البيانات وتستقبلها.'},
{t:'صِل كل حاسوب بالمحوّل بكبل إيثرنت (Ethernet)',ok:()=>{const s=q('switch')[0],h=D.filter(ends);return !!s&&h.length>=2&&h.every(d=>L.some(l=>l.k=='eth'&&((l.a==s.id&&l.b==d.id)||(l.b==s.id&&l.a==d.id))))},hl:()=>cab(`${N('switch')},${N('pc')},${N('laptop')}`)(),w:'هذه شبكة محلية سلكية (LAN). اتصال الأجهزة ببعضها لا يعني أنها متصلة بالإنترنت.'},
{t:'من حاسوب أجرِ Ping إلى عنوان الحاسوب الآخر',ok:()=>!!ev.p_pc,hl:tp,w:'نجاح Ping يثبت أن الجهازين يتبادلان رسائل عبر الشبكة.'}]},
{n:'PAN وMAN وWAN',lv:'أساس',g:'ميّز بين الشبكة الشخصية والمحلية/المدينية والواسعة حسب المساحة التي تغطيها.',k:'PAN حول شخص واحد، MAN ضمن مدينة أو منطقة حضرية، وWAN تربط مسافات ومناطق كبيرة. الإنترنت مثال على WAN.',s:[
courseQuiz('pan','ساعة ذكية تتصل بهاتف صاحبها ضمن بضعة أمتار: أي نوع؟',['PAN · شبكة شخصية','MAN · شبكة مدينية','WAN · شبكة واسعة'],0,'PAN (Personal Area Network / réseau personnel) تربط أجهزة حول شخص واحد.'),
courseQuiz('man','شبكة تربط مباني جامعة موزعة داخل مدينة: أي نوع؟',['PAN · شبكة شخصية','MAN · شبكة مدينية','WAN · شبكة واسعة'],1,'MAN (Metropolitan Area Network / réseau métropolitain) تغطي مدينة أو منطقة حضرية.'),
courseQuiz('wan','شبكة تربط فروع مؤسسة في دول مختلفة: أي نوع؟',['PAN · شبكة شخصية','MAN · شبكة مدينية','WAN · شبكة واسعة'],2,'WAN (Wide Area Network / réseau étendu) تربط مواقع بعيدة؛ الإنترنت مثال مشهور.') ]},
{n:'نظير إلى نظير وعميل-خادم',lv:'أساس',g:'تعرّف كيف تتبادل الأجهزة الموارد مباشرة أو عبر جهاز يقدّم خدمة.',k:'في P2P يتبادل الحاسوبان الأدوار والموارد مباشرة. في Client-Server يطلب العميل خدمة من خادم يوفّرها؛ وقد يكون الخادم حاسوباً عادياً مخصصاً لهذه المهمة.',s:[
courseQuiz('p2p','في شبكة نظير إلى نظير (Peer-to-Peer / pair à pair)، كيف تتبادل الأجهزة الموارد؟',['كل جهاز يمكنه مشاركة موارده مباشرة مع الآخر','لا يتصل أي جهاز بجهاز آخر','يجب أن يكون الإنترنت هو الخادم'],0,'في P2P يمكن لكل حاسوب أن يطلب مورداً ويشارك مورداً.'),
courseQuiz('client-server','في نموذج Client-Server، من يقدّم الملف المشترك؟',['العميل الذي يطلب الملف','الخادم الذي يستضيف الملف','كبل الإيثرنت'],1,'العميل (Client / client) يطلب الخدمة، والخادم (Server / serveur) يقدّمها. قد يكون الخادم حاسوباً عادياً.') ]},
{n:'طوبولوجيات الشبكة',lv:'أساس',g:'تعرّف شكل Star وRing وBus، واختر الوصف الذي يطابق كل شكل.',k:'Star توصل الأجهزة بمركز مثل Switch. Ring تغلق الأجهزة في حلقة. Bus تشترك فيها الأجهزة في كبل رئيسي واحد.',s:[
courseQuiz('star-topology','في الطوبولوجيا النجمية Star (en étoile)، كيف تتصل الأجهزة؟',['كل جهاز يتصل بمحوّل مركزي','كل جهاز يتصل بجهازين لتكوين حلقة','كل الأجهزة تشترك في كبل رئيسي'],0,'Star / étoile: لكل جهاز وصلة إلى مركز الشبكة، غالباً محوّل (Switch).'),
courseQuiz('ring-topology','في الطوبولوجيا الحلقية Ring (en anneau)، كيف تتصل الأجهزة؟',['بمركز واحد فقط','كل جهازين متجاورين حتى تتكون حلقة','على طول كبل رئيسي مشترك'],1,'Ring / anneau: تتصل الأجهزة على التوالي وتعود الوصلة من الأخير إلى الأول.'),
courseQuiz('bus-topology','ما الذي يميّز طوبولوجيا Bus (en bus)؟',['كبل رئيسي مشترك تتصل به الأجهزة','حلقة مغلقة حول الأجهزة','محوّل مركزي تتصل به كل الأجهزة'],0,'Bus: وسط أو كبل رئيسي مشترك؛ إذا انقطع هذا الكبل قد تتأثر الشبكة كلها.') ]},
{n:'مكوّنات شبكة Star',lv:'أساس',g:'تعرّف وظيفة المحوّل وبطاقة الشبكة وكبل إيثرنت قبل بناء الشبكة.',k:'بطاقة الشبكة (NIC) توصل الحاسوب بالشبكة. كبل Ethernet يصلها بالمحوّل. يجمع Switch الوصلات لتكوين شبكة Star.',s:[
courseQuiz('nic','ما وظيفة بطاقة الشبكة (NIC / carte réseau)؟',['تمكين الجهاز من الاتصال بالشبكة','تخزين الملفات المشتركة','توزيع الكهرباء على الصف'],0,'لكل حاسوب واجهة شبكة (Network Interface Card) سلكية أو لاسلكية؛ كثير من الحواسيب فيها بطاقة Ethernet مدمجة.'),
courseQuiz('switch-role','ما الجهاز الذي يعمل عادةً كمركز في شبكة Star سلكية؟',['Switch · محوّل','Printer · طابعة','Modem · مودم'],0,'المحوّل (Switch / commutateur) يجمع كبلات الأجهزة. لا تحتاج شبكة LAN صغيرة إلى الإنترنت كي تعمل.'),
courseQuiz('star-hardware','أي قائمة تحتوي المكوّنات الأساسية لشبكة Star سلكية بسيطة؟',['حاسوبان، واجهات شبكة، كبلات Ethernet، وSwitch','هاتف واحد وإنترنت فقط','طابعة USB بلا حاسوب'],0,'تحتاج الأجهزة إلى واجهات شبكة (غالباً مدمجة)، وكبل لكل حاسوب، ومحوّل بعدد منافذ كافٍ.') ]},
{n:'إعداد شبكة محلية بسيطة',lv:'تطبيق',g:'ابنِ شبكة Star فيها محوّل وحاسوبان، ثم تأكد من حصولهما على اتصال محلي واختبر Ping.',k:'المحوّل يربط الأجهزة داخل LAN. يستطيع الحاسوبان التواصل محلياً من دونه إنترنت أو راوتر؛ الراوتر يُضاف عند الحاجة إلى الاتصال بشبكات أخرى أو توزيع الإعدادات تلقائياً.',s:[
{t:'أضف محوّلاً (Switch / commutateur)',ok:()=>q('switch').length>0,hl:()=>P('switch'),w:'المحوّل هو مركز شبكة Star السلكية. لا تحتاج الشبكة المحلية إلى راوتر كي تعمل.'},
{t:'أضف حاسوبين وصِل كلاً منهما بالمحوّل بكبل Ethernet',ok:()=>{const s=q('switch')[0],h=D.filter(ends);return !!s&&h.length>=2&&h.every(d=>L.some(l=>l.k=='eth'&&((l.a==s.id&&l.b==d.id)||(l.b==s.id&&l.a==d.id))))},hl:()=>D.filter(ends).length<2?P('pc'):cab(`${N('switch')},${N('pc')},${N('laptop')}`)(),w:'كل جهاز يحتاج إلى واجهة شبكة وكبل خاص به إلى المحوّل. هذا هو شكل Star.'},
{t:'افحص أن للحاسوبين عنواني IP مختلفين من الشبكة المحلية نفسها',ok:()=>{const h=D.filter(ends);return h.length>=2&&h.every(d=>d.ip&&d.mask)&&new Set(h.map(d=>d.ip)).size===h.length&&h.every(d=>same(d.ip,d.mask,h[0].ip))},hl:ip0,w:'من دون DHCP يختار المحاكي عنواناً محلياً تلقائياً لكل حاسوب. المهم أن يكون العنوانان مختلفين ومن الشبكة نفسها؛ لا حاجة إلى بوابة أو إنترنت.'},
{t:'أجرِ Ping بين الحاسوبين',ok:()=>!!ev.p_pc,hl:tp,w:'نجاح Ping يؤكد أن إعداد الشبكة الأساسية يعمل. لا نحتاج إلى إضافة جهاز الإنترنت.'}]},
{n:'مشاركة الملفات والطابعة',lv:'تطبيق',g:'فعّل المشاركة على حاسوبين في LAN، شارك مجلداً وطابعة USB من الحاسوب الأول، ثم افتحهما واختبر الطباعة من الحاسوب الثاني.',k:'المجلد والطابعة موجودان على الحاسوب المضيف، ويصل إليهما العميل عبر الشبكة. أبقِ الحاسوب المضيف قيد التشغيل وفعّل اكتشاف الشبكة ومشاركة الملفات والطابعات على الجهازين.',init(){const W=cv.clientWidth,H=cv.clientHeight,s=mk('switch',Math.round(W*.5),Math.round(H*.4)),h=mk('pc',Math.round(W*.25),Math.round(H*.72)),c=mk('pc',Math.round(W*.75),Math.round(H*.72)),p=mk('printer',Math.round(W*.12),Math.round(H*.38));link(s.id,h.id);link(s.id,c.id);this.host=h.id;this.client=c.id;this.printer=p.id;sel=h.id},s:[
{t:'على الحاسوب المضيف افتح Sharing وفعّل اكتشاف الشبكة ومشاركة الملفات والطابعات',ok:()=>{const h=get(MIS[lv].host);return !!h&&h.disc&&h.fps},hl:()=>N('pc'),w:'المضيف (Host / hôte) هو الجهاز الذي يستضيف المجلد والطابعة.'},
{t:'فعّل الخيارين نفسيهما على الحاسوب العميل',ok:()=>{const c=get(MIS[lv].client);return !!c&&c.disc&&c.fps},hl:()=>N('pc'),w:'العميل (Client / client) يحتاج إلى اكتشاف الشبكة كي يرى موارد المضيف.'},
{t:'على المضيف شارك مجلد Documents باسم ClassFiles',ok:()=>{const h=get(MIS[lv].host),f=h&&fol(h)[0];return !!f&&!!f.sh&&f.sh.n=='ClassFiles'},hl:()=> '#dk [data-a=fl]',w:'شارك المجلد من File Explorer على المضيف. اسم المشاركة ClassFiles.'},
{t:'من File Explorer على العميل افتح المجلد المشترك ClassFiles',ok:()=>!!ev.flOpen,hl:()=> '#dk [data-a=fl]',w:'افتح اسم الحاسوب المضيف ثم مجلده المشترك. أنت الآن تصل إلى ملف عبر LAN.'},
{t:'اختر كبل USB وصِل الطابعة بالحاسوب المضيف',ok:()=>{const h=get(MIS[lv].host),p=get(MIS[lv].printer);return !!h&&!!p&&usbTo(h,p)},hl:()=>cab(`${N('pc')},${N('printer')}`,'usb')(),w:'طابعة USB موصولة مباشرة بجهاز واحد. بعد تفعيل المشاركة يستطيع الحاسوب الآخر استخدامها عبر LAN.'},
{t:'من Printers على المضيف شارك الطابعة باسم ClassPrinter',ok:()=>{const h=get(MIS[lv].host),p=get(MIS[lv].printer);return !!h&&!!p&&h.ps&&h.ps[p.id]=='ClassPrinter'},hl:pr,w:'الطابعة المشتركة موصولة بالمضيف، لكن يمكن للعميل إضافتها عبر الشبكة.'},
{t:'من Printers على العميل أضف ClassPrinter المشتركة',ok:()=>{const c=get(MIS[lv].client),p=get(MIS[lv].printer);return !!c&&!!p&&(c.rpr||[]).some(x=>x.p==p.id&&x.h==MIS[lv].host)},hl:pr,w:'اختر الطابعة التي يشاركها الحاسوب المضيف، وليس طابعة USB محلية.'},
{t:'أرسل صفحة اختبار من العميل إلى الطابعة المشتركة',ok:()=>{const c=get(MIS[lv].client),p=get(MIS[lv].printer);return !!c&&!!p&&!!p.pl&&p.pl.some(j=>j.f==c.name)},hl:pr,w:'نجاح الطباعة يوضح أن مورداً آخر، وهو الطابعة، أصبح متاحاً عبر الشبكة.'}]}
];
const LEGACY_MIS=[
{n:'أول اتصال',lv:'مبتدئ',g:'أنشئ شبكة محلية سلكية من حاسوبين وكبل إيثرنت متقاطع (Crossover)، ثم تأكد أنهما يتواصلان بـ Ping.',k:'حاسوبان وكبل يكوّنان أصغر شبكة. بلا راوتر اختار كل حاسوب عنوان 169.254.x.x بنفسه.',s:[
{t:'اسحب حاسوباً إلى لوحة العمل',ok:()=>q('pc').length>0,hl:()=>P('pc'),w:'الحاسوب جهاز طرفي: يرسل البيانات ويستقبلها.'},
{t:'أضف حاسوباً ثانياً',ok:()=>q('pc').length>1,hl:()=>P('pc'),w:'الشبكة تحتاج جهازين على الأقل.'},
{t:'اختر «كبل إيثرنت» من الصندوق ثم اضغط الحاسوبين لوصلهما',ok:()=>L.some(l=>l.k=='eth'),hl:cab(N('pc')),w:'بين جهازين متماثلين (حاسوب–حاسوب) نستخدم كبلاً متقاطعاً (Crossover)، وبين حاسوب ومحوّل كبلاً مستقيماً. سيذكر السجل نوع الكبل. ملاحظة: هذه قاعدة الأجهزة القديمة؛ أما بطاقات الشبكة الحديثة فتكتشف النوع تلقائياً (Auto-MDI-X) فيعمل أي كبل.',p:'أي عنوان IP سيظهر وليس هناك راوتر؟'},
{t:'اختر حاسوباً، اكتب IP الآخر واضغط Ping',ok:()=>ev.p_pc,hl:tp,w:'Ping رسالة اختبار صغيرة؛ وصول الردّ يثبت أن الجهازين يتواصلان.'}]},
{n:'إضافة محوّل',lv:'سهل',g:'أنشئ شبكة نجمية: ثلاثة حواسيب موصولة بمحوّل (Switch) وتتواصل فيما بينها.',k:'المحوّل يجمع أجهزة كثيرة في شبكة واحدة. العناوين 169.254 طبيعية هنا: لا يوجد خادم DHCP.',s:[
{t:'أضف محوّلاً',ok:()=>q('switch').length>0,hl:()=>P('switch'),w:'المحوّل نقطة اللقاء المركزية في الشبكة السلكية.'},
{t:'أضف ثلاثة حواسيب (حاسوب أو محمول)',ok:()=>D.filter(ends).length>2,hl:()=>P('pc'),w:'كل حاسوب يأخذ منفذاً خاصاً في المحوّل.'},
{t:'صِل كل حاسوب بالمحوّل بكبل',ok:()=>L.filter(l=>typ(l).includes('switch')&&l.k=='eth').length>2,hl:cab(`${N('switch')},${N('pc')},${N('laptop')}`),w:'كبل واحد لكل جهاز، وللمحوّل 8 منافذ.',p:'لماذا تظهر العلامة البرتقالية (!)؟'},
{t:'أجرِ Ping من حاسوب إلى آخر',ok:()=>ev.ping,hl:tp,w:'تسير البيانات: حاسوب ← محوّل ← حاسوب. راقب الحزمة والمسار الأخضر.'}]},
{n:'الموزّع أم المحوّل؟',lv:'سهل',g:'اكتشف عملياً الفرق بين الموزّع (Hub) والمحوّل (Switch) في توزيع البيانات.',k:'الموزّع ينسخ الإشارة إلى كل المنافذ فيسمعها الجميع. المحوّل يرسلها إلى المنفذ المقصود فقط.',s:[
{t:'أضف موزّعاً وثلاثة حواسيب وصِلها به',ok:()=>q('hub').length>0&&L.filter(l=>typ(l).includes('hub')&&l.k=='eth').length>2,hl:()=>!q('hub').length?P('hub'):D.filter(ends).length<3?P('pc'):cab(`${N('hub')},${N('pc')},${N('laptop')}`)(),w:'الموزّع جهاز بسيط بلا ذكاء.'},
{t:'أجرِ Ping بين حاسوبين وراقب الحزم الرمادية',ok:()=>ev.ping,hl:tp,w:'الحزم الرمادية نسخ وصلت لأجهزة لم تُقصد: بطء وخصوصية أقل.',p:'هل سيصل الإرسال إلى الحاسوب الثالث أيضاً؟'},
{t:'افصل الكبلات عن الموزّع (اضغط الكبل)، أضف محوّلاً وصِل به الحواسيب',ok:()=>L.filter(l=>typ(l).includes('switch')&&l.k=='eth').length>2,hl:()=>!q('switch').length?P('switch'):cab(`${N('switch')},${N('pc')},${N('laptop')}`)(),w:'لكل حاسوب منفذ إيثرنت واحد، لذا افصله أولاً.'},
{t:'أجرِ Ping عبر المحوّل وقارن',ok:()=>ev.psw,hl:tp,w:'لا حزم رمادية الآن: المحوّل يرسل للمنفذ المقصود فقط. (قد ترى وميضاً برتقالياً في أول Ping: هذا بثّ ARP يسأل «من يملك هذا العنوان؟» فيصل للجميع مرة واحدة، ثم يتعلم المحوّل. حدّد المحوّل لترى جدول MAC.)'}]},
{n:'أساسيات عناوين IP',lv:'مبتدئ',g:'أنشئ شبكة صغيرة واضبط عنوان IP وقناع الشبكة والبوابة يدوياً، ثم اختبر الاتصال.',k:'عنوان IP يعرّف واجهة الجهاز على شبكة IP. يجب أن تكون العناوين فريدة، وأن تتوافق إعدادات الشبكة حتى يتم الاتصال.',s:[
{t:'أضف محوّلاً وحاسوبين وصِل كلاً منهما بالمحوّل',ok:()=>q('switch').length>0&&D.filter(ends).length>=2&&L.filter(l=>l.k=='eth'&&typ(l).includes('switch')).length>=2,hl:()=>!q('switch').length?P('switch'):P('pc'),w:'المحوّل يربط الأجهزة في شبكة محلية واحدة.'},
{t:'افتح إعدادات الشبكة للحاسوب الأول واضبط IP على 192.168.1.10 والقناع 255.255.255.0',ok:()=>D.filter(ends).some(d=>d.ip=='192.168.1.10'&&d.mask=='255.255.255.0'),hl:ip0,w:'العنوان 192.168.1.10 مثال لعنوان خاص داخل شبكة محلية. القناع /24 يحدد أن أول ثلاثة أجزاء تمثل الشبكة.'},
{t:'اضبط الحاسوب الثاني على 192.168.1.20 والقناع نفسه',ok:()=>D.filter(ends).some(d=>d.ip=='192.168.1.20'&&d.mask=='255.255.255.0'),hl:ip0,w:'يجب أن يكون لكل جهاز عنوان مختلف، لكن ضمن الشبكة نفسها في هذا التمرين.'},
{t:'من أحد الحاسوبين أجرِ Ping إلى عنوان الحاسوب الآخر',ok:()=>ev.p_pc,hl:tp,w:'نجاح Ping يعني أن الجهازين تبادلا رسائل اختبار عبر الشبكة.'}]},
{n:'الراوتر وDHCP',lv:'متوسط',g:'أنشئ شبكة براوتر ومحوّل وحاسوبين تأخذ عناوينها تلقائياً عبر DHCP.',k:'خادم DHCP أعطى كل جهاز عنواناً حراً مع عنوان البوابة. هذا «إيجار» مؤقت: في الواقع ينتهي ويُجدَّد.',s:[
{t:'أضف راوتراً ومحوّلاً ثم صِلهما',ok:()=>L.some(l=>typ(l).includes('router')&&typ(l).includes('switch')),hl:()=>!q('router').length?P('router'):!q('switch').length?P('switch'):cab(`${N('router')},${N('switch')}`)(),w:'يتصل الراوتر بالمحوّل ليصل إلى كل أجهزته.'},
{t:'أضف حاسوبين وصِلهما بالمحوّل',ok:()=>D.filter(d=>ends(d)&&d.st=='on').length>1,hl:()=>D.filter(ends).length<2?P('pc'):cab(`${N('pc')},${N('switch')}`)(),w:'عند الانضمام يعطيه الراوتر (خادم DHCP) عنواناً مثل 192.168.1.10 ويخبره بالبوابة.',p:'ما العنوان الذي سيأخذه الحاسوب الأول؟'},
{t:'أجرِ Ping للراوتر على 192.168.1.1',ok:()=>ev.p_router,hl:tp,w:'192.168.1.1 هو عنوان البوابة: باب شبكتك إلى الخارج.'}]},
{n:'الاتصال بالإنترنت',lv:'متوسط',g:'اربط شبكتك المحلية بالإنترنت عبر الراوتر وتحقق بـ Ping إلى 8.8.8.8.',k:'المحوّل يربط أجهزة الشبكة الواحدة، أما الراوتر فهو البوابة إلى شبكات أخرى كالإنترنت.',s:[
{t:'أضف راوتراً وصِل حاسوباً به',ok:()=>L.some(l=>l.k=='eth'&&typ(l).includes('router')&&(ends(get(l.a))||ends(get(l.b)))),hl:()=>!q('router').length?P('router'):!q('pc').length?P('pc'):cab(`${N('router')},${N('pc')}`)(),w:'الحاسوب يأخذ عنوانه من الراوتر.'},
{t:'أضف «الإنترنت» وصِله بالراوتر',ok:()=>L.some(l=>typ(l).includes('net')&&typ(l).includes('router')),hl:()=>!q('net').length?P('net'):cab(`${N('net')},${N('router')}`)(),w:'الراوتر يربط شبكتك المحلية بالشبكة الخارجية.'},
{t:'من الحاسوب أجرِ Ping إلى 8.8.8.8',ok:()=>ev.p_net,hl:tp,w:'الرسالة تمر عبر الراوتر (البوابة) لتخرج من شبكتك.',p:'ماذا لو وصلتَ الحاسوب بالإنترنت مباشرة بلا راوتر؟ جرّب.'}]},
{n:'مشاركة الطابعات',lv:'صعب',g:'جهّز الطباعة: طابعة USB لحاسوب واحد، وطابعة شبكة يستخدمها الجميع.',k:'طابعة USB تخدم حاسوباً واحداً، وطابعة الشبكة تخدم الجميع.',s:[
{t:'أضف حاسوباً وطابعة USB وصِلهما بـ «كبل USB»',ok:()=>L.some(l=>l.k=='usb'),hl:()=>!q('pc').length?P('pc'):!q('printer').length?P('printer'):cab(`${N('pc')},${N('printer')}`,'usb')(),w:'كبل USB يوصل الطابعة بحاسوب واحد مباشرة.'},
{t:'اطبع صفحة اختبار على طابعة USB',ok:()=>ev.pr_printer,hl:pr,w:'الحاسوب الموصول بالكبل فقط يستطيع استخدامها.'},
{t:'أضف حاسوباً ثانياً وحاول إضافة طابعة USB من  الطابعات بكتابة مسارها',ok:()=>ev.prfail,hl:()=>q('pc').length<2?P('pc'):pr(),w:'اكتب مساراً مثل \\\\IP\\Printer1: ستفشل لأن الطابعة موصولة بالحاسوب الأول وحده ولم تُشارك.',p:'هل تظهر الطابعة تلقائياً في الحاسوب الثاني؟'},
{t:'أضف محوّلاً وطابعة شبكة، وصِلهما والحاسوب بالمحوّل',ok:()=>{const n=q('nprinter')[0];return !!n&&D.some(d=>ends(d)&&pth(bfs(d.id),n.id))},hl:()=>!q('switch').length?P('switch'):!q('nprinter').length?P('nprinter'):cab(`${N('switch')},${N('nprinter')},${N('pc')}`)(),w:'لطابعة الشبكة عنوان IP خاص وتُستخدم عبر المحوّل.'},
{t:'من  الطابعات أضف طابعة الشبكة ثم اطبع صفحة اختبار',ok:()=>ev.pr_nprinter,hl:pr,w:'فعّل اكتشاف الشبكة من  مركز المشاركة لتظهر في قائمة الإضافة، أو اكتب عنوان IP الطابعة. بعد الإضافة يطبع عليها أي حاسوب في الشبكة.'}]},
{n:'إدارة الراوتر وواي فاي آمن',lv:'خبير',g:'ادخل إلى إدارة الراوتر من المتصفح، وأمّن الواي فاي بكلمتي مرور قويتين، ثم صِل محمولاً.',k:'تُضبط إعدادات الراوتر من متصفح حاسوب عبر عنوانه. غيّر كلمتي المرور الافتراضيتين (الواي فاي والإدارة)، وإن نسيتهما فزر Reset يعيد الإعدادات الأصلية.',s:[
{t:'أضف راوتراً وصِل به حاسوباً بكبل',ok:()=>L.some(l=>l.k=='eth'&&typ(l).includes('router')&&(ends(get(l.a))||ends(get(l.b)))),hl:()=>!q('router').length?P('router'):!q('pc').length?P('pc'):cab(`${N('router')},${N('pc')}`)(),w:'الإعداد الأول يتم من حاسوب موصول بكبل.'},
{t:'من سطح مكتب الحاسوب ← المتصفح: ادخل عنوان الراوتر وسجّل الدخول ببيانات الملصق',ok:()=>ev.login,hl:br0,w:'ملصق الراوتر يحمل عنوان الإدارة واسم المستخدم وكلمة المرور الافتراضية.',p:'ما عنوان صفحة الراوتر؟'},
{t:'غيّر كلمة مرور الواي فاي إلى قوية (أحرف وأرقام) واحفظ',ok:()=>ev.pwch,hl:br0,w:'كلمات المرور الافتراضية معروفة لدى الجميع، والقوية تمنع الغرباء.',p:'هل تكفي 11111111؟ جرّب.'},
{t:'غيّر كلمة مرور الإدارة أيضاً',ok:()=>ev.apch,hl:br0,w:'من يعرف كلمة الإدارة يتحكم في الشبكة كلها.'},
{t:'أضف محمولاً قرب الراوتر وانضم: سطح المكتب ← واي فاي',ok:()=>D.some(d=>d.w),hl:()=>!q('laptop').length?P('laptop'):wf(),w:'اختر الشبكة وأدخل كلمة المرور الجديدة. (الحاسوب المكتبي يحتاج بطاقة واي فاي أولاً.)'},
{t:'من المحمول أجرِ Ping للحاسوب السلكي',ok:()=>ev.lw,hl:tp,w:'السلكي واللاسلكي يشتركان في شبكة واحدة عبر الراوتر.'}]},
{n:'إصلاح الأعطال',lv:'تحدٍّ',g:'أصلح الشبكة المعطّلة حتى يتواصل المحمول مع كل الحواسيب.',k:'افحص بالترتيب: الكبلات، ثم الحالة (✓ ! ×)، ثم العناوين، ثم Ping. وزر Reset آخر الحلول: يمسح كل التعديلات.',
init(){const W=cv.clientWidth,H=cv.clientHeight,m=(t,x,y)=>mk(t,Math.round(W*x),Math.round(H*y)),r=m('router',.5,.17),s=m('switch',.5,.46),a=m('pc',.25,.78);m('pc',.65,.8);m('laptop',.82,.3);r.ssid=r.def.ssid='Home-WiFi';r.pw='changed99';link(s.id,a.id)},s:[
{t:'الحاسوب بعلامة (!): صِل المحوّل بالراوتر',ok:()=>L.some(l=>typ(l).includes('router')&&typ(l).includes('switch')),hl:cab(`${N('router')},${N('switch')}`),w:'بلا راوتر لا يوجد DHCP، فيأخذ الجهاز عنوان 169.254.',p:'ما سبب العلامة البرتقالية؟'},
{t:'حاسوب بعلامة (×): وصّله بالمحوّل',ok:()=>q('pc').every(d=>d.st=='on'),hl:cab(`${N('switch')},${N('pc')}`),w:'علامة × تعني عدم وجود أي رابط.'},
{t:'الواي فاي لا يقبل كلمة مرور الملصق (غُيّرت): أعد ضبط الراوتر بزر Reset',ok:()=>ev.reset,hl:()=>$('#rst')?'#rst':N('router'),w:'اضغط الزر مطولاً: يعيد الراوتر إلى إعدادات المصنع المطبوعة على الملصق.'},
{t:'انضم المحمول إلى «Home-WiFi» بكلمة مرور الملصق',ok:()=>D.some(d=>d.t=='laptop'&&d.w),hl:wf,w:'سطح المكتب ← واي فاي ← الشبكة ← كلمة مرور الملصق.'},
{t:'من المحمول أجرِ Ping لكل حاسوب مكتبي، واحداً واحداً',ok:()=>{const p=q('pc');return p.length>0&&p.every(x=>ev.lwids&&ev.lwids[x.id])},hl:tp,w:'نجاح Ping لكل حاسوب يؤكد أن كل شيء يعمل (يجب اختبار كل حاسوب على حدة).'}]},
{n:'العناوين اليدوية وتعارض IP',lv:'متقدم',g:'أصلح شبكة فيها جهازان بالعنوان نفسه وجهاز بعنوان من شبكة أخرى، حتى يصل الجميع إلى الإنترنت.',k:'العنوان اليدوي مسؤوليتك: يجب أن يكون فريداً، وداخل شبكة الراوتر (IP والقناع)، وأن تشير البوابة إلى عنوان الراوتر. DHCP يفعل هذا كله تلقائياً.',
init(){const W=cv.clientWidth,H=cv.clientHeight,m=(t,x,y)=>mk(t,Math.round(W*x),Math.round(H*y)),r=m('router',.5,.17),s=m('switch',.5,.46),a=m('pc',.2,.8),b=m('pc',.5,.84),c=m('pc',.8,.8),n=m('net',.84,.17);
r.ssid=r.def.ssid='Lab-WiFi';[[r,s],[s,a],[s,b],[s,c],[r,n]].forEach(x=>link(x[0].id,x[1].id));
r.ls={};r.ls[a.id]=10;r.nx=10;b.cfg={m:'static',ip:'192.168.1.10',mask:'255.255.255.0',gw:'192.168.1.1'};c.cfg={m:'static',ip:'192.168.2.20',mask:'255.255.255.0',gw:'192.168.2.1'}},s:[
{t:'حاسوبان بعلامة (!) لأن لهما العنوان نفسه: افتح «إعدادات الشبكة» في أحدهما وغيّر عنوانه (أو أعده إلى DHCP)',ok:()=>q('pc').length>0&&!D.some(d=>d.cf),hl:ip0,w:'لا يجوز أن يحمل جهازان العنوان نفسه في شبكة واحدة: لا يعرف أحد لمن يسلّم الرسالة. DHCP يمنع ذلك تلقائياً؛ أما العناوين اليدوية فمسؤوليتك.',p:'من سيردّ على Ping إلى 192.168.1.10؟'},
{t:'حاسوب عنوانه من شبكة أخرى (192.168.2.x): ضع عنواناً 192.168.1.x والقناع 255.255.255.0 والبوابة 192.168.1.1',ok:()=>{const e=D.filter(ends);return e.length>0&&e.every(d=>d.ip&&same(d.ip,d.mask,'192.168.1.1')&&d.gw=='192.168.1.1')},hl:ip0,w:'البوابة 192.168.2.1 غير موجودة في هذه الشبكة، فلا يعرف الحاسوب كيف يخرج منها.',p:'هل ينجح Ping إلى 8.8.8.8 قبل التصحيح؟ جرّب.'},
{t:'من أي حاسوب أجرِ Ping إلى الإنترنت 8.8.8.8',ok:()=>ev.p_net,hl:tp,w:'الآن العناوين صحيحة والبوابة صحيحة، فيخرج Ping عبر الراوتر.'}]},
{n:'راوتران وشبكتان',lv:'متقدم',g:'ابنِ شبكتين لكل منهما راوتر وحاسوب، ثم صِل الراوترين بكبل ليتخاطب الحاسوبان.',k:'كل راوتر له شبكته (192.168.1.x و192.168.2.x). جهازان في شبكتين مختلفتين لا يتخاطبان إلا عبر راوتر، وكل راوتر ينقص TTL بمقدار 1.',s:[
{t:'أضف راوترين، وصِل بكل راوتر حاسوباً (مباشرة أو عبر محوّل)',ok:()=>q('router').length>1&&new Set(D.filter(d=>ends(d)&&d.st=='on'&&d.gw).map(d=>d.gw)).size>1,hl:()=>q('router').length<2?P('router'):D.filter(ends).length<2?P('pc'):cab(`${N('router')},${N('pc')}`)(),w:'كل راوتر يوزّع عناوين شبكته: الأول 192.168.1.x والثاني 192.168.2.x.',p:'هل سيتخاطب الحاسوبان وهما في شبكتين منفصلتين؟ جرّب Ping.'},
{t:'صِل الراوترين ببعضهما بكبل مباشر',ok:()=>L.some(l=>typ(l)[0]=='router'&&typ(l)[1]=='router'),hl:cab(N('router')),w:'الكبل بين راوترين يربط شبكتين. أما لو وصلتهما بمحوّل واحد فسيصيران في شبكة واحدة وبخادمي DHCP متعارضين.',p:'ماذا لو وصلتَ الراوترين بمحوّل بدل كبل مباشر؟ جرّب.'},
{t:'من حاسوب أجرِ Ping إلى حاسوب الشبكة الأخرى',ok:()=>ev.rtHost,hl:tp,w:'الرسالة تذهب إلى البوابة ثم الراوتر الآخر ثم الحاسوب. لاحظ أن TTL نقص بمقدار 1 عند كل راوتر.'}]}
,{n:'الطاقة وسطح المكتب',lv:'تطبيقي',g:'تحكّم في تشغيل الحواسيب وإيقافها، وافتح سطح المكتب وقائمة Start والتطبيقات على جهاز يعمل.',k:'حالة الطاقة مستقلة عن حالة الشبكة: On يعني أن الحاسوب يعمل، أما نقطة الشبكة فتوضح إن كان متصلاً. لا يمكن فتح سطح المكتب عندما يكون الجهاز مطفأ.',init(){const W=cv.clientWidth,H=cv.clientHeight;const a=mk('pc',Math.round(W*.34),Math.round(H*.48));mk('laptop',Math.round(W*.68),Math.round(H*.48));this.host=a.id;sel=a.id},s:[
{t:'افتح معلومات الحاسوب المكتبي ثم أطفئه من زر الطاقة',ok:()=>{const d=get(MIS[lv].host);return !!d&&d.on===false&&dkd!==d.id},hl:()=>N('pc'),w:'زر الطاقة يبدّل حالة الجهاز فعلياً. عند الإيقاف يغلق سطح المكتب وتنتهي جلساته.'},
{t:'شغّل الحاسوب مجدداً وتأكد من ظهور On باللون الأخضر',ok:()=>{const d=get(MIS[lv].host);return !!d&&d.on!==false},hl:()=>N('pc'),w:'علامة On الخضراء تعني أن الجهاز يعمل. لا تعني بالضرورة أنه متصل بالشبكة.'},
{t:'افتح معلومات الحاسوب ثم اختر فتح سطح المكتب',ok:()=>{const d=get(MIS[lv].host);return !!d&&dkd===d.id&&!dka&&!winStart},hl:()=>N('pc'),w:'انقر على الحاسوب لعرض معلوماته، ثم اضغط فتح سطح المكتب. إذا كان مطفأً فشغّله أولاً.'},
{t:'افتح قائمة Start ثم شغّل Notepad',ok:()=>dka=='txt'&&!!dkd,hl:()=> '#dk .win8start, #dk .start-power',w:'قائمة Start هي مدخل التطبيقات. افتح Notepad منها أو من اختصاره على سطح المكتب.'},
{t:'أطفئ الحاسوب المحمول ثم أعد تشغيله',ok:()=>{const d=q('laptop')[0];return !!d&&d.on!==false&&d.powerCycle&&d.powerCycle.off&&d.powerCycle.on},hl:()=>N('laptop'),w:'تظهر علامة Off الحمراء عند الإيقاف، ثم تعود On الخضراء عند التشغيل.'}]},
{n:'الملفات النصية والطباعة',lv:'تطبيقي',g:'أنشئ ملفاً نصياً حقيقياً، حرّر محتواه واحفظه، ثم اطبعه على طابعة USB وافحص الورقة الناتجة.',k:'ملف ‎.txt‎ يحتفظ بمحتوى نصي يمكن فتحه وتعديله. عند الطباعة تُرسل نسخة من النص المحفوظ إلى قائمة الطباعة ومعاينة الورقة.',init(){const W=cv.clientWidth,H=cv.clientHeight;const a=mk('pc',Math.round(W*.38),Math.round(H*.48));const p=mk('printer',Math.round(W*.68),Math.round(H*.48));link(a.id,p.id,'usb');this.host=a.id;this.printer=p.id;sel=a.id},s:[
{t:'افتح سطح مكتب الحاسوب ثم افتح File Explorer',ok:()=>!!dkd&&dka=='fl',hl:()=> '#dk .deskicon, #dk [data-a=fl]',w:'File Explorer يعرض ملفات ‎.txt‎ والمجلدات الموجودة على هذا الحاسوب.'},
{t:'أنشئ ملفاً جديداً باسم Lesson.txt وافتحه في Notepad',ok:()=>{const d=get(MIS[lv].host);return !!d&&!!d.txtFiles&&Object.prototype.hasOwnProperty.call(d.txtFiles,'Lesson.txt')&&d.openTxt=='Lesson.txt'&&dka=='txt'},hl:()=> '#dk [data-a=fl], #dk [data-a=txt]',w:'أنشئ الملف من File Explorer، ثم افتحه في Notepad. الملف يُحفظ ضمن ملفات هذا الحاسوب.'},
{t:'اكتب نصاً من سطرين على الأقل ثم اضغط حفظ',ok:()=>{const d=get(MIS[lv].host),v=d&&d.txtFiles&&d.txtFiles['Lesson.txt'];return !!v&&v.trim().length>=20&&v.includes('\n')},hl:()=> '#dk textarea#txtbody, #dk button',w:'لا يكفي أن يظهر النص في المحرر؛ اضغط حفظ كي يُكتب في الملف نفسه.'},
{t:'اطبع Lesson.txt من Notepad ثم افحص معاينة الورقة',ok:()=>{const p=get(MIS[lv].printer);return !!p&&!!p.pl&&p.pl.some(j=>j.file=='Lesson.txt'&&j.content&&j.content.trim().length>=20)},hl:()=> '#dk #txtprinter, #dk button.pri',w:'المعاينة تعرض محتوى الملف الذي أرسلته للطابعة، وليس صفحة اختبار ثابتة.'}]},
{n:'الحسابات ومشاركة الملفات',lv:'متقدم',g:'أنشئ حساباً محلياً على حاسوب مضيف، فعّل مشاركة الملفات، وادخل إلى مجلد مشترك من حاسوب آخر ببيانات الاعتماد الصحيحة.',k:'بيانات الدخول تخص الحاسوب المضيف. يجب أن يكون المضيف قيد التشغيل، وأن تكون الأجهزة متصلة بالشبكة، وأن تكون مشاركة الملفات مفعّلة قبل فتح المجلد.',init(){const W=cv.clientWidth,H=cv.clientHeight;const r=mk('router',Math.round(W*.5),Math.round(H*.18)),s=mk('switch',Math.round(W*.5),Math.round(H*.48)),a=mk('pc',Math.round(W*.28),Math.round(H*.8)),b=mk('pc',Math.round(W*.72),Math.round(H*.8));link(r.id,s.id);link(s.id,a.id);link(s.id,b.id);this.host=a.id;this.client=b.id;sel=a.id},s:[
{t:'من معلومات الحاسوب المضيف أضف حساباً باسم labuser وكلمة مرور LabNet2026',ok:()=>{const h=get(MIS[lv].host);return !!h&&accs(h).some(a=>a.u=='labuser'&&a.p=='LabNet2026')},hl:()=>N('pc'),w:'أنشئ الحساب على الجهاز الذي سيستضيف المجلد. سيستخدم الحاسوب الآخر اسم المستخدم وكلمة المرور نفسيهما.'},
{t:'على المضيف افتح Network and Sharing Center وفعّل اكتشاف الشبكة ومشاركة الملفات والطابعات',ok:()=>{const h=get(MIS[lv].host);return !!h&&h.disc&&h.fps},hl:()=> '#dk [data-a=sh]',w:'اكتشاف الشبكة يجعل الجهاز مرئياً، ومشاركة الملفات والطابعات تسمح بالوصول إلى موارده.'},
{t:'من File Explorer على المضيف شارك مجلد Documents باسم ClassFiles',ok:()=>{const h=get(MIS[lv].host),f=h&&fol(h)[0];return !!f&&!!f.sh&&f.sh.n=='ClassFiles'},hl:()=> '#dk [data-a=fl]',w:'يجب تفعيل مشاركة الملفات أولاً. اختر اسماً واضحاً للمشاركة وحدد صلاحية مناسبة.'},
{t:'انتقل إلى الحاسوب العميل وافتح المشاركة باستخدام labuser وكلمة المرور الصحيحة',ok:()=>!!ev.shLogin&&!!ev.flOpen,hl:()=> '#dk [data-a=fl]',w:'أدخل بيانات الحساب الموجود على المضيف، لا حساب الحاسوب العميل. نجاح تسجيل الدخول ثم فتح المجلد يكمل المهمة.'}]},
{n:'تشخيص الطاقة والاتصال',lv:'متقدم',g:'ميّز بين حالة تشغيل الحاسوب وحالة اتصاله بالشبكة، ثم أصلح الاتصال واختبره باستخدام Ping.',k:'مؤشر On/Off يعبّر عن الطاقة فقط. مؤشر الشبكة يعبّر عن الاتصال: أخضر لاتصال سليم، أصفر لاتصال محدود، وأحمر عند انقطاع الرابط.',init(){const W=cv.clientWidth,H=cv.clientHeight;const s=mk('switch',Math.round(W*.5),Math.round(H*.35)),a=mk('pc',Math.round(W*.28),Math.round(H*.72)),b=mk('pc',Math.round(W*.72),Math.round(H*.72));link(s.id,a.id);this.sw=s.id;this.host=a.id;this.peer=b.id;sel=a.id},s:[
{t:'أطفئ الحاسوب المتصل ولاحظ أن مؤشر الطاقة يصبح Off أحمر',ok:()=>{const h=get(MIS[lv].host);return !!h&&h.on===false},hl:()=>N('pc'),w:'انظر إلى الشارة أسفل زاوية صورة الجهاز: هذه حالة الطاقة وليست حالة الشبكة.'},
{t:'شغّل الحاسوب وتأكد من عودة مؤشر On الأخضر',ok:()=>{const h=get(MIS[lv].host);return !!h&&h.on!==false},hl:()=>N('pc'),w:'قد يصبح مؤشر الطاقة أخضر بينما يبقى مؤشر الشبكة أحمر إذا لم يوجد كبل.'},
{t:'صِل الحاسوب الثاني بالمحوّل بكبل إيثرنت',ok:()=>{const h=get(MIS[lv].peer),s=get(MIS[lv].sw);return !!h&&!!s&&L.some(l=>l.k=='eth'&&((l.a==h.id&&l.b==s.id)||(l.b==h.id&&l.a==s.id)))},hl:()=>cab(`${N('switch')},${N('pc')}`)(),w:'تأكد من توصيل طرفي الكبل بالجهازين الصحيحين. مجرد تشغيل الحاسوب لا ينشئ اتصالاً شبكياً.'},
{t:'أجرِ Ping بين الحاسوبين بعد توصيلهما',ok:()=>!!ev.p_pc,hl:tp,w:'نجاح Ping يثبت أن الاتصال يعمل. إذا فشل، راجع الطاقة أولاً ثم الكبل ثم عنوان IP.'}]}
];
const MIS=[...COURSE_MIS,...LEGACY_MIS];
let lessonSeen=[];let challengePanelOpen=false;
const LESSONS={
'ما هي الشبكة وLAN؟':['ما هي الشبكة المحلية؟','الشبكة (Network / réseau) أجهزة متصلة لتبادل المعلومات أو الموارد مثل الملفات والطابعة. الشبكة المحلية LAN (Local Area Network / réseau local) تغطي مكاناً محدوداً كالمنزل أو الصف. لا يلزم أن تكون متصلة بالإنترنت.','شبكة Star بسيطة:\nحاسوب ─┐\nحاسوب ─┼─ Switch\nطابعة ─┘'],
'PAN وMAN وWAN':['ما مساحة الشبكة؟','PAN (Personal Area Network / réseau personnel): أجهزة حول شخص، مثل الهاتف والساعة. MAN (Metropolitan Area Network / réseau métropolitain): شبكة ضمن مدينة. WAN (Wide Area Network / réseau étendu): تربط مواقع بعيدة؛ الإنترنت مثال عليها.','أجب عن ثلاثة أمثلة، وفكّر في المساحة التي تغطيها كل شبكة.'],
'نظير إلى نظير وعميل-خادم':['من يشارك المورد؟','Peer-to-Peer (P2P / pair à pair): الأجهزة تتبادل الموارد مباشرة ويمكن أن يطلب كل جهاز مورداً ويشاركه. Client-Server (client-serveur): العميل يطلب خدمة، والخادم يقدّمها؛ قد يكون الخادم حاسوباً عادياً.','ميّز بين تبادل مباشر وبين حاسوب يستضيف ملفاً للآخرين.'],
'طوبولوجيات الشبكة':['كيف تتصل الأجهزة؟','الطوبولوجيا (Topology / topologie) تصف شكل توصيل الأجهزة. Star / étoile: مركز واحد. Ring / anneau: حلقة مغلقة. Bus: كبل رئيسي مشترك.','Star:\nPC ─┐\nPC ─┼─ Switch\nPC ─┘\n\nRing: PC ─ PC\n       │    │\n       PC ─ PC\n\nBus: PC  PC  PC\n     ────┴───┴──── كبل رئيسي'],
'مكوّنات شبكة Star':['ما الذي نحتاج إليه؟','واجهة الشبكة NIC (Network Interface Card / carte réseau) تصل الجهاز بالشبكة. كبل Ethernet / câble Ethernet يصل كل جهاز بالمحوّل Switch / commutateur. واجهة Ethernet تكون مدمجة عادةً.','المحوّل هو المركز؛ كل حاسوب له كبل مستقل إليه.'],
'إعداد شبكة محلية بسيطة':['كيف نجهّز شبكة LAN؟','صِل الراوتر بالمحوّل والحواسيب بالمحوّل. يمنح الراوتر غالباً عناوين IP تلقائية عبر DHCP (Dynamic Host Configuration Protocol). المحوّل يربط أجهزة LAN؛ الراوتر يربط LAN بشبكات أخرى.','لا تضف جهاز الإنترنت في هذا الدرس: سنختبر الشبكة المحلية فقط.'],
'مشاركة الملفات والطابعة':['كيف يستخدم حاسوبان المورد نفسه؟','فعّل اكتشاف الشبكة ومشاركة الملفات والطابعات. المضيف (Host / hôte) يقدّم المجلد والطابعة، والعميل (Client / client) يصل إليهما عبر LAN. يجب أن يبقى المضيف مشغلاً.','شارِك مجلداً وطابعة USB موصولة بالمضيف، ثم افتحهما واطبع من العميل.'],
'الطاقة وسطح المكتب':['ما الفرق بين الطاقة والاتصال؟','حالة الطاقة تخبرك هل الحاسوب يعمل. حالة الشبكة تخبرك هل يستطيع تبادل البيانات. يمكن أن يكون الحاسوب مشغلاً لكنه غير متصل بأي شبكة.','جرّب إيقاف الحاسوب وتشغيله، ثم افتح سطح المكتب وقائمة Start وشغّل Notepad.'],
'الملفات النصية والطباعة':['كيف يعمل الملف النصي والطباعة؟','ملف ‎.txt‎ يخزن نصاً عادياً. عند حفظه يصبح المحتوى جزءاً من الملف، ويمكن إرساله إلى طابعة متصلة أو مشتركة.','أنشئ ملفاً، اكتب فيه نصاً، احفظه، ثم اطبعه وافحص معاينة الورقة.'],
'الحسابات ومشاركة الملفات':['لماذا نحتاج إلى حساب على الحاسوب المضيف؟','عند حماية المشاركة بكلمة مرور، يتحقق الحاسوب المضيف من اسم مستخدم وكلمة مرور لحساب محلي موجود لديه.','أنشئ حساباً على المضيف وفعّل المشاركة، ثم استخدم بياناته من الحاسوب العميل.'],
'تشخيص الطاقة والاتصال':['كيف تميّز بين مؤشري الطاقة والشبكة؟','مؤشر الطاقة يوضح حالة تشغيل الجهاز، بينما مؤشر الشبكة يوضح جودة الاتصال. تشغيل الحاسوب وحده لا يكفي لنجاح Ping.','افصل بين الحالتين عملياً: أوقف الجهاز، شغّله، ثم افحص الكبل والاتصال.'],
'أول اتصال':['ما هي الشبكة؟','الشبكة مجموعة أجهزة متصلة لتبادل البيانات والموارد. يمكن أن يكون الاتصال سلكياً أو لاسلكياً.','ابدأ بجهازين وكبل، ثم اختبر هل يستطيع أحدهما الوصول إلى الآخر.'],
'إضافة محوّل':['لماذا نحتاج إلى محوّل؟','المحوّل (Switch) يربط عدة أجهزة داخل الشبكة المحلية، ويتعلم عناوين MAC ليوجه الإطارات إلى المنفذ المناسب.','لاحظ كيف يتصل كل حاسوب بمنفذ مختلف في المحوّل.'],
'الموزّع أم المحوّل؟':['كيف يختلف Hub عن Switch؟','الموزّع Hub يكرر الإشارة إلى المنافذ، بينما يتعلم المحوّل عناوين MAC ويوجه الإطار عادةً إلى المنفذ المقصود.','قارن حركة البيانات عند استخدام الموزّع ثم المحوّل.'],
'أساسيات عناوين IP':['ما هو عنوان IP؟','عنوان IPv4 يتكون من أربعة أرقام تفصل بينها نقاط، مثل 192.168.1.10. يستخدمه الجهاز للتعريف بعنوانه على شبكة IP.','في هذا الدرس ستستخدم عنوانين مختلفين ضمن الشبكة 192.168.1.0/24.'],
'الراوتر وDHCP':['كيف يحصل الجهاز على إعداداته تلقائياً؟','DHCP يوزع إعدادات الشبكة مثل عنوان IP وقناع الشبكة والبوابة الافتراضية، بدلاً من إدخالها يدوياً على كل جهاز.','راقب العنوان الذي يحصل عليه الحاسوب بعد الاتصال بالراوتر.'],
'الاتصال بالإنترنت':['ما الفرق بين الشبكة المحلية والإنترنت؟','الشبكة المحلية تربط أجهزتك القريبة. الراوتر يمرر البيانات بين شبكتك وشبكات أخرى، ومنها الإنترنت.','تابع المسار من الحاسوب إلى الراوتر ثم إلى نقطة الإنترنت المحاكية.'],
'مشاركة الطابعات':['كيف تعمل الطابعة عبر الشبكة؟','طابعة USB تتصل مباشرة بحاسوب. أما طابعة الشبكة فلها اتصال شبكي ويمكن للأجهزة المصرح لها استخدامها.','قارن بين توصيل USB والطابعة المتصلة بالمحوّل.'],
'إدارة الراوتر وواي فاي آمن':['كيف نحمي الشبكة اللاسلكية؟','نقطة الوصول اللاسلكية تتيح للأجهزة الاتصال بالشبكة عبر Wi-Fi. استخدم كلمة مرور قوية وغيّر بيانات الإدارة الافتراضية.','ستغير إعدادات الشبكة ثم توصل جهازاً لاسلكياً.'],
'إصلاح الأعطال':['كيف تبدأ تشخيص مشكلة اتصال؟','ابدأ بالطبقة المادية: الطاقة والكبل والاتصال اللاسلكي. ثم تحقق من عنوان IP والقناع والبوابة، وبعدها استخدم Ping.','اتبع خطوات التشخيص واحدة تلو الأخرى ولا تغيّر كل الإعدادات دفعة واحدة.'],
'العناوين اليدوية وتعارض IP':['ما الذي يجعل إعداد IP صحيحاً؟','يجب أن يكون عنوان الجهاز فريداً، وأن يتوافق مع قناع الشبكة. وللوصول إلى شبكات أخرى، يحتاج الجهاز إلى بوابة افتراضية صحيحة.','ستصلح تعارض عنوان ومشكلة جهاز موجود في شبكة مختلفة.'],
 'راوتران وشبكتان':['لماذا نحتاج إلى التوجيه؟','عندما تكون الأجهزة في شبكات IP مختلفة، تمر الحزم عبر راوتر يختار المسار التالي نحو الوجهة.','راقب انتقال الحزمة عبر الراوترين في هذا التمرين المبسط.']};
function ms(){const cp=$('#challengePanel');if(cp)cp.hidden=free||!challengePanelOpen;try{localStorage.setItem('nl3',JSON.stringify({v:3,lv,done,free,lessonSeen}))}catch(e){}$('#bMd').textContent=free?' رسم حر':' التحديات';if(free){document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));$('#ms').innerHTML=`<div class='challenge-head'><b>تفاصيل التحدي</b><button onclick="challengePanelOpen=false;$('#challengePanel').hidden=true">إخفاء</button></div><div class='mc'><div class='mh'><b> رسم حر</b></div><div class='note'>ابنِ شبكتك بحرية بلا مهام. اختر «التحديات» لتحصل على هدف نهائي وخطوات صغيرة.</div><div class='row'><button class='pri' onclick='openCp()'> اختر تحدياً</button></div></div>`;return}const m=MIS[lv],ok=m.s.map(s=>s.ok()),i=ok.indexOf(false),fin=i<0;if(fin&&!done[lv]){done[lv]=1;log(`اكتمل المستوى ${lv+1}: ${m.n}`,'ok')}$('#ms').innerHTML=`<div class='challenge-head'><b>تفاصيل التحدي</b><button onclick="challengePanelOpen=false;$('#challengePanel').hidden=true">إخفاء</button></div><div class='mc'><div class='mh'><span class='lvb'>${m.lv}</span><b>المستوى ${lv+1}: ${m.n}</b></div><div class='pg'>${MIS.map((_,j)=>`<i class='${done[j]?'f':j==lv?'c':''}'></i>`).join('')}</div>${!lessonSeen[lv]?`<div class='lesson'><h3> قبل أن تبدأ: ${esc((LESSONS[m.n]||['مفهوم الشبكة'])[0])}</h3><p>${esc((LESSONS[m.n]||['',''])[1]||'تعرف على الفكرة الأساسية قبل تنفيذ النشاط.')}</p><div class='tip'><b>ماذا ستفعل؟</b><br>${esc((LESSONS[m.n]||['','',''])[2]||m.g)}</div><div class='lessonbar'><small>شرح تمهيدي · حوالي دقيقة</small><button class='pri' onclick='startLesson()'>فهمت، ابدأ التطبيق ←</button></div></div>`:''}<div class='goal'> <b>الهدف النهائي</b><br>${m.g}</div><div class='sub'>الخطوات الصغيرة</div><ol class='st'>${m.s.map((s,j)=>`<li class='${ok[j]?'d':j==i?'c':''}'><span class='ck'>${ok[j]?'✓':j+1}</span><span>${s.t}${ok[j]?' (تم)':''}</span></li>`).join('')}</ol>${fin?`<div class='win' role='status'><b>أحسنت! اكتمل المستوى</b><br>${m.k}</div>${lv<MIS.length-1?`<button class='pri' onclick='goLv(lv+1)'>المستوى التالي</button>`:''}`:gOn?`<div class='help'><b>لماذا؟</b> ${m.s[i].w}${m.s[i].p?`<br><b>توقّع:</b> ${m.s[i].p}`:''}</div>`:''}<div class='row'><select aria-label='اختر المستوى' onchange='goLv(+this.value)'>${MIS.map((x,j)=>`<option value='${j}' ${j==lv?'selected':''}>${done[j]?'✓ ':''}المستوى ${j+1}: ${x.n}</option>`).join('')}</select><button onclick='gOn=!gOn;ms()' aria-pressed='${gOn}'>الإرشاد: ${gOn?'يعمل':'متوقف'}</button></div><div class='row'><button onclick='goLv(lv)'>إعادة المستوى</button></div><small style='color:var(--mu);display:block;margin-top:8px'>لوحة المفاتيح: Tab للتنقل بين الأجهزة، Enter للاختيار أو التوصيل، الأسهم للتحريك، Delete للحذف.</small></div>`;document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));if(gOn&&!fin){const s=m.s[i].hl();if(s)document.querySelectorAll(s).forEach(e=>e.classList.add('hl'))}}
const renderChallenge=ms;
ms=function(){renderChallenge();if(free)return;const m=MIS[lv],complete=m.s.map(s=>s.ok()),i=complete.indexOf(false),step=m.s[i],quiz=step&&step.quiz;if(!quiz)return;const selected=ev.courseQuiz&&ev.courseQuiz[quiz.key],box=document.createElement('section');box.className='quizbox';box.setAttribute('aria-label','سؤال قصير');box.innerHTML=`<h3>${esc(quiz.prompt)}</h3><div class="qchoices">${quiz.choices.map((choice,n)=>`<button type="button" class="qchoice" aria-pressed="${selected===n}" onclick="answerCourse('${quiz.key}',${n})">${esc(choice)}</button>`).join('')}</div>${selected===undefined?'':`<p class="qfeedback" role="status">${selected===quiz.answer?'إجابة صحيحة.':'حاول مرة أخرى.'} ${esc(quiz.why)}</p>`}`;$('#ms .goal')?.after(box)};
const renderQuizDisclosure=ms;
ms=function(){renderQuizDisclosure();const box=$('#ms .quizbox');if(!box)return;const selected=!!box.querySelector('.qchoice[aria-pressed="true"]'),wasOpen=!!box.querySelector('details')?.open;const body=box.innerHTML;box.innerHTML=`<details class="quiz-disclosure" ${selected||wasOpen?'open':''}><summary><span>سؤال قصير</span><small>اقرأ الهدف والإرشاد أولاً، ثم افتح السؤال</small></summary><div class="quiz-question">${body}</div></details>`};
function topologyGallery(){const node=(x,y,n)=>`<g><circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="#4674a6" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="9" font-weight="700" fill="#264360">${n}</text></g>`;const sw=`<rect x="104" y="64" width="42" height="28" rx="6" fill="#e8f1ff" stroke="#2563eb" stroke-width="2"/><text x="125" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">SW</text>`;return `<div class="topology-gallery" aria-label="رسوم توضيحية لطوبولوجيات Bus وStar وRing"><figure><figcaption>Star · نجمي</figcaption><svg viewBox="0 0 250 132" role="img" aria-label="أجهزة متصلة بمحوّل مركزي"><g stroke="#7b91aa" stroke-width="2"><path d="M125 78 50 28M125 78 200 28M125 78 50 112M125 78 200 112"/></g>${sw}${node(50,28,'PC')}${node(200,28,'PC')}${node(50,112,'PC')}${node(200,112,'PC')}</svg></figure><figure><figcaption>Ring · حلقي</figcaption><svg viewBox="0 0 250 132" role="img" aria-label="أربعة أجهزة في حلقة مغلقة"><g fill="none" stroke="#7b91aa" stroke-width="3"><path d="M125 24 198 66 125 108 52 66Z"/></g>${node(125,24,'PC')}${node(198,66,'PC')}${node(125,108,'PC')}${node(52,66,'PC')}</svg></figure><figure><figcaption>Bus · ناقل</figcaption><svg viewBox="0 0 250 132" role="img" aria-label="أجهزة متصلة بكبل رئيسي مشترك"><path d="M28 94h194" stroke="#d78b24" stroke-width="4" stroke-linecap="round"/><g stroke="#7b91aa" stroke-width="2"><path d="M60 94V55M112 94V55M164 94V55M208 94V55"/></g>${node(60,43,'PC')}${node(112,43,'PC')}${node(164,43,'PC')}${node(208,43,'PC')}</svg></figure></div>`}
const renderTopologyLesson=ms;
ms=function(){renderTopologyLesson();if(!free&&MIS[lv]?.n=='طوبولوجيات الشبكة'){const tip=$('#ms .lesson .tip'),goal=$('#ms .goal');if(tip)tip.innerHTML=`<b>مخططات طوبولوجيا الشبكة</b>${topologyGallery()}`;else if(goal&&!$('#ms .topology-gallery'))goal.insertAdjacentHTML('afterend',topologyGallery())}};
function startLesson(){lessonSeen[lv]=1;ms()}
const goLv=n=>{free=false;challengePanelOpen=true;$('#challengePanel').hidden=false;cpClose();lv=n;D=[];L=[];uid=1;nums={};sel=null;pend=null;ev={};hot=[];log(`المستوى ${n+1}: ${MIS[n].n}`);if(MIS[n].init)MIS[n].init();setMode('sel')};
function banner(){const b=$('#mb');b.hidden=mode!='cab';b.innerHTML=mode=='cab'?`<span>${pend?'اضغط الآن <b>الجهاز الثاني</b> لإتمام الكبل.':`${CAB[ctype].n}: اختر الجهازين لإضافة كبل واحد. يعود إلى التحريك تلقائياً بعد 10 ثوانٍ.`}</span><button>تم</button>`:'';const x=b.querySelector('button');if(x)x.onclick=()=>setMode('sel')}
function rev(id,b){const i=$('#'+id),h=i.type=='password';i.type=h?'text':'password';b.textContent=h?'إخفاء':'إظهار';b.setAttribute('aria-pressed',h)}
function pkt(p,fl){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const Q=p.map(get),pa=a=>'M'+a.map(n=>n.x+' '+n.y).join(' L'),t=Math.max(.5,(p.length-1)*.45),c=(f,d,b,u)=>`<circle r='7' style='fill:${f}' opacity='${b?0:1}'>${b?`<set attributeName='opacity' to='1' begin='${b}s'/>`:''}<animateMotion dur='${u}s' begin='${b}s' path='${d}' fill='freeze'/></circle>`;let h=c('var(--ac)',pa(Q),0,t)+c('var(--ok)',pa([...Q].reverse()),t,t);Q.forEach((n,i)=>{if(n.t=='hub'||(fl&&n.t=='switch'))edges().forEach(e=>{const o=e.a==n.id?get(e.b):e.b==n.id?get(e.a):null;if(o&&e.k!='usb'&&!p.includes(o.id))h+=c(n.t=='hub'?'var(--mu)':'#f59e0b',pa([n,o]),i*.45,.5)})});const k=$('#pk');k.innerHTML=h;k.setCurrentTime(0);setTimeout(()=>k.innerHTML='',t*2000+600)}
$('#nodes').addEventListener('keydown',e=>{const n=e.target.closest('.node');if(!n)return;const d=get(+n.dataset.id),s=e.shiftKey?40:12,v={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(v){e.preventDefault();d.x=clamp(d.x+v[0],48,cv.clientWidth-48);d.y=clamp(d.y+v[1],40,cv.clientHeight-40);sel=d.id;kf=d.id;render()}else if(e.key=='Enter'||e.key==' '){e.preventDefault();if(mode=='cab'){if(pend==null){pend=d.id;cableTimeout()}else{link(pend,d.id,ctype);pend=null;setMode('sel');return}}sel=d.id;kf=d.id;render()}});
$('#pal').addEventListener('keydown',e=>{const p=e.target.closest('.pi');if(!p||(e.key!='Enter'&&e.key!=' '))return;e.preventDefault();if(p.dataset.cab)return setCab(p.dataset.cab);const t=p.dataset.t;if(t=='nic'){const d=get(sel);if(d&&d.t=='pc'){d.nic=true;log(`رُكّبت بطاقة الواي فاي في ${d.name}`,'ok')}else toast('اختر حاسوباً أولاً ثم ركّب بطاقة الواي فاي')}else{const d=mk(t,clamp(cv.clientWidth/2+(Math.random()-.5)*240,48,cv.clientWidth-48),clamp(cv.clientHeight/2+(Math.random()-.5)*160,40,cv.clientHeight-40));sel=d.id;log(`تمت إضافة ${d.name}`);log(' '+INFO[t])}render()});
const d0=()=>get(sel);
const rp=n=>(Math.random().toString(36)+'abcdefghijk').slice(2,2+n);
function wf(){return $('#dk .ap')?'#dk .ap':$('#dk:not([hidden])')?'#dk [data-a=wifi]':`#ib .dkb,${N('laptop')},${N('pc')}`}
function br0(){return $('#dk:not([hidden])')?'#dk [data-a=br]':`#ib .dkb,${N('pc')},${N('laptop')}`}
function co(m){const d=d0();if(!d)return;(d.co=d.co||[]).push(m);if(d.co.length>80)d.co.shift();const e=$('#co');if(e)e.textContent=d.co.slice(-14).join('\n')}
function openDk(id){if(get(id).on===false)return toast('الحاسوب مطفأ: شغّله أولاً');$('#info').hidden=true;dkd=id;dka='';winStart=false;dkMax=false;deskSelected='';render()}
function closeDk(){dkd=null;winStart=false;dkMax=false;dkRender()}
function dkApp(a){dka=a;winStart=false;render()}
function dkToggleStart(){winStart=!winStart;dka='';render()}
function dkMaximize(){dkMax=!dkMax;$('#dk').classList.toggle('dk-maximized',dkMax);dkRender()}
function dkRender(){const e=$('#dk'),d=get(dkd);if(!d||sel!=dkd||d.on===false){dkd=null;e.hidden=true;return}e.hidden=false;
const A=[['wifi','📶','Wi-Fi'],['br','🌐','Browser'],['cmd','⌨','Terminal'],['prn','🖨','Printers'],['fl','📁','File Explorer'],['sh','🔗','Sharing'],['ip','⚙','Network Settings'],['txt','📝','Notepad']];
const icon=a=>({'wifi':'📶','br':'🌐','cmd':'⌨️','prn':'🖨️','fl':'📁','sh':'🔗','ip':'⚙️','txt':'📝'}[a]||'▣');
 const appTitle=A.find(a=>a[0]===dka)?.[2]||'';
 let h='';if(dka=='wifi')h+=wifiUI(d);else if(dka=='br'){h+=brUI(d);if(d.br&&d.br.p=='admin'&&get(d.br.r))h+=routerAdvancedUI(get(d.br.r))}else if(dka=='ip')h+=settingsUI(d);else if(dka=='sh')h+=shUI(d);else if(dka=='fl')h+=flUI(d);
else if(dka=='cmd')h+=`<div class="note">Terminal · Try <b>ipconfig</b>, <b>arp -a</b>, <b>net view</b> or <b>ping</b>.</div><datalist id="ips">${D.filter(x=>x.ip&&x!=d).map(x=>`<option value="${x.ip}">${esc(x.name)}</option>`).join('')}</datalist><div class="row" style="margin-top:0"><input id="pt" dir="ltr" list="ips" placeholder="ping 192.168.1.10 · ipconfig · arp -a · net view" onkeydown="if(event.key=='Enter')doPing()"><button class="pri" onclick="doPing()">Run</button></div><pre id="co">${esc((d.co||[]).slice(-14).join('\n'))}</pre>`;
else if(dka=='prn')h+=prnUI(d);else if(dka=='txt')h+=txtEditorUI(d);
const pins=A.map(a=>`<button class="os-pin" onclick="dkApp('${a[0]}')"><span>${icon(a[0])}</span><small>${a[2]}</small></button>`).join('');
const shortcuts=[['ip','⚙️','Settings'],['wifi','📶','Wi-Fi'],['br','🌐','Browser'],['fl','📁','Files'],['prn','🖨️','Printers'],['txt','📝','Notepad']];
if(!dka){e.querySelector('.in').innerHTML=`<div class="os-shell"><div class="os-windowbar"><span class="os-windowbrand">⊞ <b>NetLab PC</b></span><span class="os-windowname">Windows Desktop Simulation</span><div class="os-windowcontrols"><button title="Maximize / Restore" onclick="dkMaximize()">□</button><button class="os-windowclose" title="Close desktop" onclick="closeDk()">×</button></div></div><div class="os-desktop"><div class="os-shortcuts">${shortcuts.map(a=>`<button class="os-shortcut" onclick="dkApp('${a[0]}')"><span>${a[1]}</span><small>${a[2]}</small></button>`).join('')}</div><div class="os-welcome"><span class="os-welcome-mark">✦</span><b>${esc(d.name)}</b><small>${esc(netLabel(d))}</small></div>${winStart?`<div class="os-start"><div class="os-start-search"><span>⌕</span><input placeholder="Search apps, settings, and documents" oninput="this.closest('.os-start').querySelectorAll('.os-pin').forEach(x=>x.hidden=!x.innerText.toLowerCase().includes(this.value.toLowerCase()))"></div><div class="os-start-head"><b>Pinned</b><button onclick="dkStartAll=!dkStartAll;dkRender()">${typeof dkStartAll!=='undefined'&&dkStartAll?'Pinned':'All apps'}　›</button></div><div class="os-pins">${pins}</div><div class="os-start-foot"><div><span class="os-avatar">👤</span><b>${esc(d.name)}</b></div><button title="Power" onclick="togPower(${d.id})">⏻</button></div></div>`:''}</div><div class="os-taskbar"><button class="os-task-start ${winStart?'active':''}" title="Start" onclick="dkToggleStart()">⊞</button><button class="os-task-search" onclick="dkToggleStart()">⌕ <span>Search</span></button><div class="os-task-apps">${A.slice(0,5).map(a=>`<button onclick="dkApp('${a[0]}')" title="${a[2]}">${icon(a[0])}</button>`).join('')}</div><div class="os-tray"><span class="os-net" title="${esc(netLabel(d))}">◉</span><span>⌃</span><div class="os-clock"><b>${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</b><small>${new Date().toLocaleDateString()}</small></div><button title="Shut down" onclick="togPower(${d.id})">⏻</button></div></div></div>`;return}
 const appWindow=`<div class="os-appwindow ${dka==='fl'?'explorer-window':''} ${dka==='txt'?'notepad-window':''} ${dka==='ip'?'settings-window':''}"><div class="os-titlebar"><div class="os-appbrand"><span>${icon(dka)}</span><b>${appTitle}</b></div><div class="os-controls"><button title="Minimize" onclick="dka='';winStart=false;render()">—</button><button title="Maximize" onclick="dkMaximize()">□</button><button class="os-close" title="Close" onclick="dka='';winStart=false;render()">×</button></div></div><div class="os-appbody ${['fl','txt','ip'].includes(dka)?'os-singleapp':''}">${['fl','txt','ip'].includes(dka)?'':`<div class="os-appnav">${A.map(a=>`<button class="${dka===a[0]?'selected':''}" onclick="dkApp('${a[0]}')"><span>${icon(a[0])}</span><small>${a[2]}</small></button>`).join('')}</div>`}<div class="os-appcontent">${h}</div></div></div>`;
e.querySelector('.in').innerHTML=`<div class="os-shell ${dkMax?'os-max':''}"><div class="os-windowbar"><span class="os-windowbrand">⊞ <b>NetLab PC</b></span><span class="os-windowname">Windows Desktop Simulation</span><div class="os-windowcontrols"><button title="Maximize / Restore" onclick="dkMaximize()">□</button><button class="os-windowclose" title="Close desktop" onclick="closeDk()">×</button></div></div><div class="os-desktop"><div class="os-shortcuts">${shortcuts.map(a=>`<button class="os-shortcut" onclick="dkApp('${a[0]}')"><span>${a[1]}</span><small>${a[2]}</small></button>`).join('')}</div>${appWindow}${winStart?`<div class="os-start"><div class="os-start-search"><span>⌕</span><input placeholder="Search apps, settings, and documents"></div><div class="os-start-head"><b>Pinned</b><button>All apps　›</button></div><div class="os-pins">${pins}</div><div class="os-start-foot"><div><span class="os-avatar">👤</span><b>${esc(d.name)}</b></div><button onclick="togPower(${d.id})">⏻</button></div></div>`:''}</div><div class="os-taskbar"><button class="os-task-start ${winStart?'active':''}" title="Start" onclick="dkToggleStart()">⊞</button><button class="os-task-search" onclick="dkToggleStart()">⌕ <span>Search</span></button><div class="os-task-apps">${A.slice(0,5).map(a=>`<button class="${dka===a[0]?'active':''}" onclick="dkApp('${a[0]}')" title="${a[2]}">${icon(a[0])}</button>`).join('')}</div><div class="os-tray"><span title="${esc(netLabel(d))}">◉</span><span>⌃</span><div class="os-clock"><b>${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</b><small>${new Date().toLocaleDateString()}</small></div><button title="Shut down" onclick="togPower(${d.id})">⏻</button></div></div></div>`;const ow=e.querySelector('.os-appwindow'),tb=e.querySelector('.os-titlebar');if(ow&&tb&&!dkMax){tb.onpointerdown=ev=>{if(ev.target.closest('.os-controls'))return;ev.preventDefault();const r=ow.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY,ox=r.left,oy=r.top;ow.style.transform='none';ow.style.left=ox+'px';ow.style.top=oy+'px';const move=e2=>{ow.style.left=(ox+e2.clientX-sx)+'px';ow.style.top=(oy+e2.clientY-sy)+'px'},up=()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up)};document.addEventListener('pointermove',move);document.addEventListener('pointerup',up,{once:true})};ow.style.resize='both';ow.style.overflow='hidden'}}

document.addEventListener('keydown',e=>{if(!dkd)return;if(e.key==='Escape'&&winStart){winStart=false;render()}else if((e.key==='Meta'||e.key==='OS')&&!e.repeat){e.preventDefault();dkToggleStart()}else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'&&dka==='txt'){e.preventDefault();saveTxt()}else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='n'&&dka==='fl'){e.preventDefault();const d=d0(),n='New text document.txt';let name=n,k=2;while(Object.prototype.hasOwnProperty.call(txtMap(d),name))name=`New text document (${k++}).txt`;txtMap(d)[name]='';d.openTxt=name;dka='txt';render()} });
function wifiUI(d){if(!canWifi(d))return '<div class="note">لا يوجد محوّل لاسلكي. اسحب <b>بطاقة واي فاي</b> من الصندوق فوق هذا الحاسوب.</div>';
if(d.w){const r=get(d.w);return `<div class="ap" style="cursor:default"><span><b>${esc(r.ssid)}</b><br><small style="color:var(--ok)">متصل</small></span><button onclick="rmL('w${d.id}')">قطع الاتصال</button></div>`}
 const aps=D.filter(r=>r.t=='router'&&r.on!==false&&r.wifi&&dist(d,r)<=R);let h=aps.length?'':'<div class="note">لا توجد شبكات في النطاق. قرّب الجهاز من راوتر يعمل واي فاي.</div>';
h+=aps.map(r=>{const s=clamp(4-Math.floor(dist(d,r)/90),1,4);return `<div class="ap" onclick="pickW(${r.id})"><span> ${esc(r.ssid)}</span><span class="bars">${[1,2,3,4].map(i=>`<i class="${i<=s?'f':''}" style="height:${4+i*3}px"></i>`).join('')}</span></div>`}).join('');
if(d.pick&&get(d.pick))h+=`<label>كلمة المرور لـ ${esc(get(d.pick).ssid)}</label><div class="row" style="margin-top:2px"><input id="wp" type="password" placeholder="أدخل كلمة المرور" aria-label="كلمة مرور الواي فاي" onkeydown="if(event.key=='Enter')conn()"><button onclick="rev('wp',this)" aria-pressed="false">إظهار</button></div><div class="row"><button class="pri" onclick="conn()">اتصال</button><button onclick="d0().pick=null;render()">إلغاء</button></div>${d.err?`<div class="err">${d.err}</div>`:''}`;return h}
function brUI(d){const b=d.br=d.br||{u:'',a:0};
let h=`<div class="row" style="margin-top:0"><input id="bu" dir="ltr" value="${esc(b.u)}" placeholder="http://192.168.1.1" onkeydown="if(event.key=='Enter')go()"><button class="pri" onclick="go()">اذهب</button></div>`;
if(b.p=='err')h+=`<div class="err">${b.m}</div>`;
else if(b.p=='net')h+='<h4> الإنترنت</h4><div class="note">وصلتَ إلى الخادم 8.8.8.8. الإنترنت يعمل!</div>';
else if(b.p=='login')h+=`<h4>راوتر «${esc(get(b.r).name)}»: تسجيل الدخول</h4><input id="lu" dir="ltr" placeholder="المستخدم" aria-label="المستخدم"><input id="lp" dir="ltr" type="password" placeholder="كلمة المرور" aria-label="كلمة المرور" onkeydown="if(event.key=='Enter')login()" style="margin-top:6px"><div class="row"><button class="pri" onclick="login()">دخول</button></div>${b.m?`<div class="err">${b.m}</div>`:''}`;
else if(b.p=='admin'){const r=get(b.r);h+=`<h4>إعدادات الواي فاي</h4><label>اسم الشبكة (SSID)</label><input id="as" dir="ltr" value="${esc(r.ssid)}"><label style="display:block;margin-top:6px">كلمة المرور</label><input id="aw" dir="ltr" value="${esc(r.pw)}"><div class="row"><button class="pri" onclick="saveW()">حفظ</button><button onclick="admW()">الواي فاي: ${r.wifi?'يعمل':'متوقف'}</button></div><h4>كلمة مرور الإدارة</h4><input id="aa" dir="ltr" placeholder="كلمة مرور جديدة (8+)"><div class="row"><button onclick="saveA()">تغيير</button></div><h4>الأجهزة المتصلة</h4>${Object.keys(r.ls||{}).filter(k=>get(+k)&&get(+k).ip).map(k=>`<div class="note" dir="ltr">${esc(get(+k).name)} — ${get(+k).ip}</div>`).join('')||'<div class="note">لا يوجد</div>'}<div class="row"><button onclick="logout()">خروج</button></div>`}
else h+='<div class="note">اكتب عنوان الراوتر المطبوع على ملصقه ثم اضغط «اذهب».</div>';return h}
function routerAdminLink(d,r){if(!d||!r||r.t!='router'||r.on===false||!d.ip||!r.ip)return false;const p=reach(d,r);return !p.e&&!!p.p&&same(d.ip,d.mask,r.ip,r.mask)}
function requireRouterAdmin(){const d=d0(),b=d.br||{},r=get(b.r);if(!routerAdminLink(d,r)){if(b){b.p='err';b.m='انقطع الاتصال بالراوتر. أعد توصيل الجهاز بالشبكة المحلية ثم افتح صفحة الراوتر من جديد.';b.a=0}render();return null}return r}
function routerAdvancedUI(r){return `<details class="rset"><summary>الشبكة المحلية و DHCP</summary><div class="rsetgrid"><label><input id="rdhcp" type="checkbox" ${r.dhcp!==false?'checked':''}> تشغيل خادم DHCP</label><label>أول عنوان في النطاق<input id="rstart" type="number" min="2" max="254" value="${r.poolStart||10}"></label><label>آخر عنوان في النطاق<input id="rend" type="number" min="2" max="254" value="${r.poolEnd||200}"></label><label>مدة التأجير بالساعات<input id="rlease" type="number" min="1" max="168" value="${r.lease||24}"></label></div></details><details class="rset"><summary>خيارات Wi‑Fi</summary><div class="rsetgrid"><label>الحماية<select id="rsecurity"><option ${r.security=='WPA2-Personal'?'selected':''}>WPA2-Personal</option><option ${r.security=='WPA3-Personal'?'selected':''}>WPA3-Personal</option></select></label><label>القناة<select id="rchannel"><option value="auto" ${r.channel=='auto'?'selected':''}>تلقائي</option>${[1,6,11].map(x=>`<option value="${x}" ${String(r.channel)==String(x)?'selected':''}>${x}</option>`).join('')}</select></label></div></details><div class="row"><button class="pri" onclick="saveRouterAdvanced()">حفظ إعدادات الشبكة</button></div><p class="rsetnote">تغيير DHCP يحدّث عناوين الأجهزة المتصلة. نطاق DHCP: ${esc(r.sub||'192.168.x')}.${r.poolStart||10}–${esc(r.sub||'192.168.x')}.${r.poolEnd||200}</p>`}
function saveRouterAdvanced(){const r=requireRouterAdmin();if(!r)return;const start=+$('#rstart').value,end=+$('#rend').value,lease=+$('#rlease').value;if(!Number.isInteger(start)||!Number.isInteger(end)||start<2||end>254||start>end)return toast('نطاق DHCP غير صالح: اختر قيمتين من 2 إلى 254، والبداية قبل النهاية');if(!Number.isInteger(lease)||lease<1||lease>168)return toast('مدة التأجير يجب أن تكون بين ساعة و168 ساعة');r.dhcp=$('#rdhcp').checked;r.poolStart=start;r.poolEnd=end;r.lease=lease;r.security=$('#rsecurity').value;r.channel=$('#rchannel').value;r.ls={};r.nx=start-1;log(`${r.name}: حُفظت إعدادات DHCP وWi‑Fi`,'ok');render()}
function go(){const d=d0(),b=d.br=d.br||{},u=$('#bu').value.trim().replace(/^https?:\/\//,'').replace(/\/$/,'');b.u=u;b.m='';
if(!d.ip){b.p='err';b.m='لا يوجد اتصال بالشبكة (افحص الكبل أو الواي فاي)'}
else{const t=D.find(x=>x.ip==u),pa=t&&t!=d?reach(d,t):null,ok2=pa&&!pa.e&&(t.t=='net'||!reach(t,d).e);
if(!t){b.p='err';b.m='تعذّر العثور على الموقع: لا يوجد جهاز بهذا العنوان'}
else if(d.cf||t.cf){b.p='err';b.m='تعارض عناوين IP: أكثر من جهاز بالعنوان نفسه، فلا يمكن الوصول بثقة'}
else if(!ok2){b.p='err';b.m=pa&&pa.e=='nogw'&&t.t=='net'?'لا بوابة: يلزم راوتر للوصول إلى الإنترنت':'تعذّر الوصول: لا يوجد مسار إلى هذا العنوان (افحص الكبلات والعنوان والقناع والبوابة)'}
else if(t.t=='router'){b.r=t.id;b.p=b.a==t.id?'admin':'login'}
else if(t.t=='net')b.p='net';
else{b.p='err';b.m='هذا الجهاز لا يشغّل خادم ويب'}}
render()}
function login(){const b=d0().br,r=requireRouterAdmin();if(!r)return;if($('#lu').value==r.au&&$('#lp').value==r.ap){b.a=r.id;b.p='admin';b.m='';ev.login=1;log('تم تسجيل الدخول إلى '+r.name,'ok')}else b.m='بيانات الدخول خاطئة. راجع الملصق على الراوتر.';render()}
function logout(){const b=d0().br;b.a=0;b.p='login';render()}
function admW(){const r=requireRouterAdmin();if(!r)return;r.wifi^=1;render()}
function saveW(){const r=requireRouterAdmin();if(!r)return;const n=$('#as').value.trim(),v=$('#aw').value;if(!n)return toast('اسم الشبكة فارغ');if(v.length<8)return toast('كلمة مرور الواي فاي 8 أحرف على الأقل');
if(/\d/.test(v)&&/\D/.test(v)&&!/^(.)\1+$/.test(v)&&v!=r.def.pw)ev.pwch=1;else toast('كلمة مرور ضعيفة أو افتراضية: امزج أحرفاً وأرقاماً ولا تكرّر حرفاً');
r.ssid=n;if(v!=r.pw){r.pw=v;D.forEach(x=>{if(x.w==r.id)x.w=null})}log('تم حفظ إعدادات الواي فاي: أعد وصل الأجهزة اللاسلكية بالكلمة الجديدة.','ok');render()}
function saveA(){const r=requireRouterAdmin();if(!r)return;const v=$('#aa').value;if(v.length<8)return toast('كلمة مرور الإدارة 8 أحرف على الأقل');if(v==r.def.ap)return toast('اختر كلمة مرور مختلفة عن الافتراضية');
r.ap=v;ev.apch=1;D.forEach(x=>{if(x.br){x.br.a=0;if(x.br.p=='admin')x.br.p='login'}});log('تغيّرت كلمة مرور الإدارة: سجّل الدخول من جديد.','ok');render()}
let rt;function rstDown(){const b=$('#rst');b.classList.add('hold');clearTimeout(rt);rt=setTimeout(doReset,2500)}
function rstUp(){clearTimeout(rt);const b=$('#rst');b&&b.classList.remove('hold')}
function doReset(){const r=d0(),f=r.def;r.ssid=f.ssid;r.pw=f.pw;r.ap=f.ap;r.ls={};r.nx=9;D.forEach(x=>{if(x.w==r.id)x.w=null;if(x.br){x.br.a=0;if(x.br.p=='admin')x.br.p='login'}});ev.reset=1;toast('أُعيد ضبط الراوتر إلى إعدادات المصنع',1);render()}
const GLOSSARY=[
['Network','الشبكة','مجموعة أجهزة متصلة لتبادل البيانات والموارد.'],['IP Address','عنوان IP','عنوان منطقي يعرّف واجهة الجهاز على شبكة IP. مثال: 192.168.1.10.'],['IPv4','الإصدار الرابع من IP','نظام عناوين يستخدم 32 بت ويكتب عادةً بأربعة أرقام مفصولة بنقاط.'],['Subnet Mask','قناع الشبكة','يحدد أي جزء من عنوان IP يمثل الشبكة وأي جزء يمثل الجهاز.'],['Default Gateway','البوابة الافتراضية','عنوان الراوتر الذي يرسل إليه الجهاز الحزم المتجهة إلى شبكات أخرى.'],['MAC Address','عنوان MAC','عنوان طبقة ربط البيانات المرتبط بواجهة الشبكة.'],['Switch','المحوّل','يربط الأجهزة في شبكة محلية ويوجه الإطارات اعتماداً على عناوين MAC.'],['Hub','الموزّع','يكرر الإشارة الواردة إلى بقية المنافذ بدلاً من اختيار منفذ الوجهة.'],['Router','الراوتر / الموجّه','يمرر حزم IP بين شبكات مختلفة.'],['DHCP','التوزيع الآلي للعناوين','بروتوكول يوزع إعدادات IP تلقائياً على الأجهزة.'],['DNS','نظام أسماء النطاقات','يترجم أسماء المواقع مثل example.com إلى عناوين IP.'],['Ping','اختبار الاتصال','أداة تستخدم رسائل ICMP Echo لاختبار إمكانية الوصول إلى وجهة.'],['ARP','بروتوكول تحليل العناوين','يساعد IPv4 على معرفة عنوان MAC المقابل لعنوان IP محلي.'],['Packet','حزمة بيانات','وحدة بيانات في طبقة الشبكة تُرسل من مصدر إلى وجهة.'],['Ethernet','إيثرنت','تقنيات شائعة للاتصال الشبكي السلكي.'],['Wi-Fi','واي فاي','تقنيات اتصال شبكي لاسلكي.'],['SSID','اسم الشبكة اللاسلكية','الاسم الذي يظهر للمستخدم عند اختيار شبكة Wi-Fi.'],['ICMP','بروتوكول رسائل التحكم','يستخدم رسائل تشخيصية مثل Echo Request وEcho Reply.'],
['LAN','شبكة محلية','شبكة تربط أجهزة ضمن مساحة محدودة مثل منزل أو مدرسة أو مكتب.'],
['WAN','شبكة واسعة','شبكة تربط شبكات محلية متباعدة جغرافياً؛ الإنترنت أكبر مثال عليها.'],
['WLAN','شبكة محلية لاسلكية','شبكة LAN تستخدم Wi-Fi لربط الأجهزة دون كابلات شبكة.'],
['PAN','شبكة شخصية','شبكة قصيرة المدى حول شخص واحد، مثل اتصال Bluetooth بين الهاتف والسماعة.'],
['Intranet','شبكة داخلية','شبكة خاصة بمؤسسة وتستخدم خدماتها ومواردها داخلياً.'],
['Internet','الإنترنت','شبكة عالمية من الشبكات المترابطة التي تتبادل البيانات باستخدام بروتوكولات مشتركة.'],
['Topology','طوبولوجيا الشبكة','الشكل أو الطريقة التي ترتبط بها أجهزة الشبكة منطقياً أو مادياً.'],
['Star Topology','الطوبولوجيا النجمية','تتصل الأجهزة فيها بجهاز مركزي مثل Switch؛ تعطل وصلة جهاز لا يوقف بقية الوصلات عادةً.'],
['Bus Topology','الطوبولوجيا الخطية / الناقل','تتشارك الأجهزة كابلًا رئيسياً واحداً؛ انقطاع العمود الفقري قد يؤثر في الشبكة كلها.'],
['Ring Topology','الطوبولوجيا الحلقية','ترتبط الأجهزة على شكل حلقة، وتمر البيانات عبر الأجهزة وفق آلية الشبكة.'],
['Mesh Topology','الطوبولوجيا الشبكية','توجد وصلات متعددة بين العقد، ما يوفر مسارات بديلة عند تعطل وصلة.'],
['Hybrid Topology','الطوبولوجيا الهجينة','تصميم يجمع أكثر من نوع من الطوبولوجيا في شبكة واحدة.'],
['Client','العميل','جهاز أو برنامج يطلب خدمة أو مورداً من جهاز أو برنامج آخر.'],
['Server','الخادم','جهاز أو برنامج يقدم خدمات أو ملفات أو موارد للأجهزة العميلة.'],
['Peer-to-Peer','نظير إلى نظير','نموذج تتبادل فيه الأجهزة الموارد مباشرةً دون الاعتماد الدائم على خادم مركزي.'],
['NIC','بطاقة واجهة الشبكة','مكوّن يتيح للحاسوب الاتصال بالشبكة السلكية أو اللاسلكية.'],
['Access Point (AP)','نقطة الوصول','جهاز يتيح للأجهزة اللاسلكية الاتصال بشبكة محلية، وغالباً يربط Wi-Fi بشبكة Ethernet.'],
['Modem','المودم','جهاز يربط شبكة المستخدم بخدمة مزود الإنترنت وفق تقنية الاتصال المستخدمة.'],
['Repeater','مكرّر الإشارة','يعيد توليد الإشارة أو تمريرها للمساعدة في توسيع مدى الاتصال.'],
['Bridge','الجسر الشبكي','يربط مقطعين من شبكة محلية ويستخدم عناوين MAC لتمرير الإطارات.'],
['Firewall','جدار الحماية','يراقب حركة الشبكة ويسمح بالاتصالات أو يمنعها وفق قواعد أمنية.'],
['NAT','ترجمة عناوين الشبكة','تعدّل عناوين IP في الحزم، وتستخدم غالباً لمشاركة عنوان عام بين أجهزة ذات عناوين خاصة.'],
['Private IP','عنوان IP خاص','عنوان يستخدم داخل الشبكات الخاصة ولا يُوجّه مباشرةً عبر الإنترنت العام.'],
['Public IP','عنوان IP عام','عنوان قابل للتوجيه على الإنترنت ويُستخدم للتواصل بين الشبكات عبر مزودي الخدمة.'],
['IPv6','الإصدار السادس من IP','نظام عناوين يستخدم 128 بت ويوفر فضاء عناوين أكبر بكثير من IPv4.'],
['CIDR','التوجيه بين النطاقات دون فئات','طريقة لكتابة بادئة الشبكة مثل 192.168.1.0/24 وتحديد حجم نطاق العناوين.'],
['Subnetting','تقسيم الشبكات','تقسيم شبكة IP إلى شبكات فرعية أصغر باستخدام قناع أو بادئة مناسبة.'],
['Loopback Address','عنوان الاسترجاع','عنوان يستخدمه الجهاز لاختبار مكدس الشبكة محلياً؛ أشهر عنوان IPv4 هو 127.0.0.1.'],
['Link-Local Address','عنوان ارتباط محلي','عنوان يستخدم للتواصل على الوصلة المحلية دون الحاجة إلى موجّه؛ في IPv4 يكون غالباً ضمن 169.254.0.0/16.'],
['TCP','بروتوكول التحكم بالنقل','بروتوكول نقل موثوق ينشئ اتصالاً ويتابع وصول البيانات وترتيبها.'],
['UDP','بروتوكول مخطط بيانات المستخدم','بروتوكول نقل دون إنشاء اتصال؛ يقلل بعض التأخير لكنه لا يضمن التسليم أو الترتيب.'],
['HTTP','بروتوكول نقل النص التشعبي','بروتوكول يستخدم لنقل صفحات الويب والموارد بين العميل والخادم.'],
['HTTPS','HTTP الآمن','نسخة من HTTP محمية باستخدام TLS لتشفير الاتصال والتحقق من هوية الخادم.'],
['FTP','بروتوكول نقل الملفات','بروتوكول لنقل الملفات بين عميل وخادم؛ توجد بدائل أكثر أماناً مثل SFTP.'],
['SFTP','بروتوكول نقل الملفات الآمن','طريقة لنقل الملفات عبر قناة SSH مشفّرة؛ وهو مختلف عن FTP التقليدي.'],
['SSH','الصدفة الآمنة','بروتوكول مشفّر لإدارة الأجهزة والخوادم عن بُعد وتنفيذ الأوامر.'],
['SMTP','بروتوكول إرسال البريد','بروتوكول يستخدم لإرسال رسائل البريد الإلكتروني بين العملاء والخوادم أو بين الخوادم.'],
['Port','منفذ الشبكة','رقم منطقي يحدد التطبيق أو الخدمة المقصودة داخل الجهاز؛ مثل TCP 80 وTCP 443.'],
['Well-Known Ports','المنافذ المعروفة','نطاق المنافذ من 0 إلى 1023، وتُخصص فيه أرقام شائعة لخدمات معروفة.'],
['Bandwidth','عرض النطاق الترددي','السعة النظرية أو القصوى لنقل البيانات خلال مدة زمنية، وتقاس عادةً بالبت في الثانية.'],
['Throughput','معدل النقل الفعلي','كمية البيانات التي نُقلت فعلياً خلال مدة زمنية، وغالباً تكون أقل من عرض النطاق.'],
['Latency','زمن التأخير','الوقت الذي تستغرقه البيانات للوصول من نقطة إلى أخرى، ويقاس عادةً بالمللي ثانية.'],
['Jitter','تذبذب التأخير','التغير في زمن وصول الحزم المتتالية، وقد يؤثر في الصوت والفيديو المباشر.'],
['Packet Loss','فقدان الحزم','عدم وصول بعض حزم البيانات إلى وجهتها، وقد يسبب تقطعاً أو إعادة إرسال.'],
['Frame','إطار بيانات','وحدة بيانات في طبقة ربط البيانات، وتحتوي في Ethernet على عناوين MAC وبيانات تحكم.'],
['MTU','أقصى وحدة نقل','أكبر حجم لحزمة IP يمكن حمله في إطار عبر وصلة معينة دون تجزئة على تلك الوصلة.'],
['VLAN','شبكة محلية افتراضية','تقسيم منطقي لشبكة محوّل إلى نطاقات منفصلة، غالباً لتحسين التنظيم والعزل.'],
['Access Port','منفذ وصول','منفذ Switch ينتمي عادةً إلى VLAN واحدة ويربط جهازاً طرفياً.'],
['Trunk Port','منفذ جذع','منفذ ينقل حركة عدة VLANs بين محوّلات أو أجهزة شبكة باستخدام وسم VLAN غالباً.'],
['STP','بروتوكول الشجرة الممتدة','يمنع حلقات الطبقة الثانية في الشبكات المحوّلة عبر حجب بعض المسارات الزائدة.'],
['PoE','الطاقة عبر Ethernet','تقنية تنقل الطاقة الكهربائية والبيانات عبر كابل Ethernet واحد إلى أجهزة متوافقة.'],
['VPN','شبكة خاصة افتراضية','تنشئ نفقاً منطقياً محمياً عبر شبكة أخرى لربط المستخدمين أو الشبكات.'],
['Port Forwarding','تحويل المنافذ','قاعدة في الراوتر توجه اتصالات واردة على منفذ معين إلى جهاز أو خدمة داخل الشبكة.'],
['Routing Table','جدول التوجيه','جدول يستخدمه الراوتر أو الجهاز لاختيار المسار والواجهة المناسبة لإرسال حزم IP.'],
['Static Routing','التوجيه الثابت','مسارات يضيفها مسؤول الشبكة يدوياً ولا تتغير تلقائياً عند تغير حالة الشبكة.'],
['Dynamic Routing','التوجيه الديناميكي','تتعلم فيه أجهزة التوجيه المسارات وتتبادلها باستخدام بروتوكولات مثل OSPF أو BGP.'],
['Broadcast','بث عام','إرسال إطار أو حزمة إلى جميع الأجهزة ضمن نطاق البث المعني.'],
['Unicast','إرسال أحادي','اتصال من مرسل واحد إلى مستقبل واحد.'],
['Multicast','إرسال متعدد','إرسال البيانات إلى مجموعة محددة من الأجهزة المشتركة في مجموعة multicast.'],
['Broadcast Domain','نطاق البث','مجموعة الأجهزة التي يمكن أن تستقبل بث الطبقة الثانية نفسه؛ تفصل أجهزة التوجيه نطاقات البث عادةً.'],
['Collision Domain','نطاق التصادم','جزء من الشبكة يمكن أن تتنافس فيه الإرسالات على الوسط نفسه؛ المحوّلات الحديثة تفصل النطاقات لكل منفذ.'],
['WPA2','حماية Wi-Fi 2','معيار أمني لشبكات Wi-Fi يستخدم عادةً AES-CCMP لحماية الاتصال.'],
['WPA3','حماية Wi-Fi 3','جيل أحدث من حماية Wi-Fi يوفر تحسينات في المصادقة والحماية مقارنةً بـ WPA2.'],
['Encryption','التشفير','تحويل البيانات إلى صيغة غير مقروءة دون مفتاح مناسب لحمايتها من الاطلاع غير المصرح به.'],
['Wi-Fi Channel','قناة Wi-Fi','جزء من نطاق التردد تستخدمه الشبكة اللاسلكية؛ اختيار قناة مناسبة قد يقلل التداخل.'],
['Interference','التداخل اللاسلكي','تأثير إشارات أو أجهزة أخرى في جودة الاتصال اللاسلكي وقد يسبب بطئاً أو انقطاعاً.'],
['DHCP Lease','مدة تأجير DHCP','الفترة التي يسمح خلالها خادم DHCP للجهاز باستخدام عنوان IP الممنوح قبل التجديد.'],
['DHCP Reservation','حجز عنوان DHCP','إعداد يجعل خادم DHCP يمنح عنواناً محدداً لواجهة جهاز معينة، غالباً بالاعتماد على MAC.'],
['DNS Resolver','محلّل DNS','خادم أو برنامج يستعلم عن سجلات DNS للحصول على عنوان IP أو معلومات اسم النطاق.'],
['OSI Model','نموذج OSI','نموذج مرجعي من سبع طبقات يشرح وظائف الاتصال الشبكي من الطبقة الفيزيائية إلى التطبيق.'],
['Physical Layer','الطبقة الفيزيائية','طبقة تنقل البتات عبر الوسط المادي مثل الكابلات والإشارات اللاسلكية.'],
['Data Link Layer','طبقة ربط البيانات','طبقة تنظم نقل الإطارات على الوصلة المحلية وتتعامل مع عناوين MAC.'],
['Network Layer','طبقة الشبكة','طبقة تتعامل مع عناوين IP وتوجيه الحزم بين الشبكات.'],
['Transport Layer','طبقة النقل','طبقة توفر الاتصال بين التطبيقات باستخدام بروتوكولات مثل TCP وUDP.'],
['RJ45','موصل Ethernet الشائع','اسم شائع للموصل modular ذي 8 مواضع المستخدم مع كابلات Ethernet النحاسية.'],
['UTP Cable','كابل أزواج مجدولة غير محمية','كابل نحاسي شائع في شبكات Ethernet، يتكون من أزواج أسلاك ملتفة لتقليل التشويش.'],
['Fiber Optic','الألياف البصرية','وسط نقل يستخدم الضوء لنقل البيانات لمسافات طويلة وبسرعات عالية ومقاومة للتداخل الكهرومغناطيسي.'],
['Duplex','نمط الإرسال المزدوج','يصف اتجاه الاتصال: نصف مزدوج يرسل في اتجاه واحد في كل مرة، وكامل مزدوج يرسل ويستقبل بالتزامن.'],
['ISP','مزود خدمة الإنترنت','شركة أو جهة توفر الاتصال بالإنترنت وخدمات الشبكة للمستخدمين.']
];
function renderGlossary(q=''){const box=$('#glossary .in'),v=q.trim().toLowerCase();const items=GLOSSARY.filter(a=>a.join(' ').toLowerCase().includes(v));box.innerHTML=`<div class="dkt"><b> قاموس الشبكات | Network Glossary</b><button onclick="$('#glossary').hidden=true" aria-label="إغلاق">✕</button></div><div class="dkc"><input class="gsearch" id="gq" placeholder="ابحث بالعربية أو الإنجليزية..." value="${esc(q)}" oninput="renderGlossary(this.value)"><div>${items.map(a=>`<div class="gitem"><b>${esc(a[0])} · ${esc(a[1])}</b><p>${esc(a[2])}</p></div>`).join('')||'<p>لا توجد نتائج مطابقة.</p>'}</div><small style="color:var(--mu)">${items.length} مصطلحاً</small></div>`;const i=$('#gq');i.focus();i.setSelectionRange(i.value.length,i.value.length)}
function openGlossary(){const e=$('#glossary');e.hidden=false;renderGlossary()}
function openCp(){challengePanelOpen=false;$('#challengePanel').hidden=true;const e=$('#cp');e.hidden=false;e.querySelector('.in').innerHTML=`<div class="dkt"><b>اختر طريقة التعلّم</b><button onclick="cpClose()" aria-label="إغلاق">✕</button></div><div class="dkc"><button class="cch ${free?'on':''}" onclick="setFree()"><b> رسم حر</b><span>ابنِ أي شبكة تريد بلا مهام، وجرّب الأجهزة بحرية.</span></button><h4>مسار أساسيات الشبكات · 7 دروس</h4>${MIS.map((m,j)=>`${j===COURSE_MIS.length?'<h4>تحديات الشبكات الإضافية</h4>':''}<button class="cch ${!free&&lv==j?'on':''}" onclick="goLv(${j})"><b>${done[j]?'✓ ':''}${j<COURSE_MIS.length?'الدرس':'المستوى'} ${j<COURSE_MIS.length?j+1:j-COURSE_MIS.length+1}: ${m.n}<small>${m.lv}</small></b><span>${m.g}</span></button>`).join('')}</div>`}
function cpClose(){$('#cp').hidden=true}
function setFree(){free=true;challengePanelOpen=false;$('#challengePanel').hidden=true;cpClose();render()}
function showImg(t){const e=$('#ip');$('#info').style.zIndex='40';e.hidden=false;e.style.position='fixed';e.style.zIndex='100000';e.style.top='50%';e.style.left='50%';e.style.transform='translate(-50%,-50%)';const vector=['hub','net','bus'].includes(t),src=t=='nic'?'wnic.webp':`${t}.webp`,art=vector?`<svg viewBox="0 0 320 220" role="img" aria-label="${T[t].n}"><use href="img/hardware.svg#${t}"></use></svg>`:`<img src="img/${src}" alt="${T[t].n}" onerror="imgErr(this,'${t}')">`;e.querySelector('.in').innerHTML=`<div class="dkt"><b> ${T[t].n} · ${NM[t][0]} · ${NM[t][1]}</b><button onclick="$('#ip').hidden=true" aria-label="إغلاق">✕</button></div><div class="dkc hardware-art">${art}</div>`}
function imgErr(i,t){i.outerHTML=`<div class="note" style="text-align:center"><div style="color:hsl(${T[t].h} 85% 60%)">${ico(t,90)}</div>لا توجد صورة بعد.<br>ضع الصورة في: <b dir="ltr">img/${t}.webp</b></div>`}
let dg=null;addEventListener('pointerdown',e=>{const pop=e.target.closest('.pop');if(pop)pop.style.zIndex=String(70+(Date.now()%1000));const t=e.target.closest('.dkt, #challengePanel .challenge-head');if(!t||e.target.closest('button'))return;const k=t.closest('.pop'),r=k.getBoundingClientRect();dg={k,x:e.clientX-r.left,y:e.clientY-r.top};k.style.transform='none';k.style.left=r.left+'px';k.style.top=r.top+'px'});
addEventListener('pointermove',e=>{if(dg){dg.k.style.left=clamp(e.clientX-dg.x,0,innerWidth-80)+'px';dg.k.style.top=clamp(e.clientY-dg.y,0,innerHeight-40)+'px'}});
addEventListener('pointerup',()=>{dg=null});
addEventListener('keydown',e=>{if(e.key=='Escape'){if(dkd)closeDk();cpClose();challengePanelOpen=false;$('#challengePanel').hidden=true;$('#ip').hidden=true;$('#info').hidden=true;$('#glossary').hidden=true}});
function toggleTopology(){const panel=$('#topoPanel'),button=$('#bTopo');if(!panel||!button){console.error('Topology UI is missing');return}topologyMode=!topologyMode;button.classList.toggle('on',topologyMode);panel.hidden=!topologyMode;if(topologyMode){log('مختبر الطوبولوجيا: أضف الحواسيب من صندوق الأجهزة، اختر النوع ثم أنشئ التوصيلات.')}render();if(topologyMode){panel.hidden=false;panel.style.display='flex'}}
function renderTopologyPanel(){const p=$('#topoPanel');if(!p)return;if(!topologyMode){p.hidden=true;p.style.display='none';return}p.hidden=false;p.style.display='flex';const hosts=D.filter(d=>ends(d));const opts=hosts.map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join('');const first=hosts[0]?.id??'',second=hosts[1]?.id??first;const labels={bus:'Bus · خطية',ring:'Ring · حلقية',star:'Star · نجمية'};const info={bus:'Bus: جميع الحواسيب تشترك في كبل رئيسي واحد. اضغط على الكبل البرتقالي لمحاكاة قطعه.',ring:'Ring: صِل ثلاثة حواسيب أو أكثر في حلقة مغلقة. افصل أي وصلة لاختبار أثر انقطاع الحلقة.',star:'Star: صِل الحواسيب بمحوّل (Switch) أو موزّع (Hub) موجود على اللوحة.'};p.innerHTML=`<span class="tpTitle"> مختبر الطوبولوجيا</span><select id="topoType" aria-label="نوع الطوبولوجيا" onchange="changeTopologyType(this.value)">${Object.entries(labels).map(([k,v])=>`<option value="${k}" ${topologyType==k?'selected':''}>${v}</option>`).join('')}</select><button class="pri" onclick="createTopology()">إنشاء الطوبولوجيا</button><select id="topoFrom" aria-label="جهاز الإرسال">${opts||'<option value="">أضف حاسوباً أولاً</option>'}</select><span>⇢</span><select id="topoTo" aria-label="جهاز الاستقبال">${opts||'<option value="">أضف حاسوباً أولاً</option>'}</select><button onclick="topologyPing()" ${hosts.length<2?'disabled':''}>اختبار Ping</button><button onclick="clearTopology()">إزالة التوصيلات</button><div class="tpInfo">${info[topologyType]} استخدم صندوق الأجهزة المعتاد لإضافة حواسيب ومحوّلات، واسحب الأجهزة لتغيير أماكنها.</div>`;if(hosts.length){$('#topoFrom').value=String(hosts.some(d=>d.id==sel)?sel:first);$('#topoTo').value=String(second)}}
function changeTopologyType(v){if(v!==topologyType)clearTopology();topologyType=v;render()}
function clearTopology(){L=L.filter(l=>!l.topo);D=D.filter(d=>!d.hidden);topologyBusId=null;topologyBroken=false;hot=[];log('أزيلت التوصيلات التي أنشأها مختبر الطوبولوجيا.');render()}
function addTopoEdge(a,b){if(L.some(l=>(l.a==a&&l.b==b)||(l.a==b&&l.b==a)))return true;const A=get(a),B=get(b);if(!A||!B)return false;if(deg(a,'eth')>=cap(A,'eth')||deg(b,'eth')>=cap(B,'eth'))return false;L.push({id:uid++,a,b,k:'eth',topo:true});return true}
function createTopology(){const hosts=D.filter(d=>ends(d));if(hosts.length<2)return toast('أضف حاسوبين أو محمولين على الأقل من صندوق الأجهزة');if(topologyType=='ring'&&hosts.length<3)return toast('الطوبولوجيا الحلقية تحتاج ثلاثة حواسيب على الأقل');const center=topologyType=='star'?D.find(d=>d.t=='switch'||d.t=='hub'):null;if(topologyType=='star'&&!center)return toast('أضف محوّلاً (Switch) أو موزّعاً (Hub) من صندوق الأجهزة أولاً');if(center){const remaining=L.filter(l=>l.k=='eth'&&(l.a==center.id||l.b==center.id)&&!hosts.some(d=>d.id==l.a||d.id==l.b)).length;if(hosts.length>cap(center,'eth')-remaining)return toast(`${center.name} لا يملك منافذ كافية؛ افصل بعض الكبلات أو أضف محوّلاً أكبر`)}clearTopology();let ok=true;const W=cv.clientWidth,H=cv.clientHeight;L=L.filter(l=>!(l.k=='eth'&&(hosts.some(d=>d.id==l.a)||hosts.some(d=>d.id==l.b))));
if(topologyType=='bus'){const bus={id:uid++,t:'bus',name:'كبل الناقل الرئيسي',x:W/2,y:H*.52,hidden:true};D.push(bus);topologyBusId=bus.id;hosts.forEach((d,i)=>{d.x=W*(.10+.80*(i/Math.max(1,hosts.length-1)));d.y=i%2?H*.80:H*.20;L.push({id:uid++,a:d.id,b:bus.id,k:'eth',topo:true})});}
else if(topologyType=='ring'){const cx=W/2,cy=H*.55,rad=Math.min(W*.34,H*.34);hosts.forEach((d,i)=>{const a=-Math.PI/2+i*2*Math.PI/hosts.length;d.x=cx+Math.cos(a)*rad;d.y=cy+Math.sin(a)*rad});for(let i=0;i<hosts.length;i++)if(!addTopoEdge(hosts[i].id,hosts[(i+1)%hosts.length].id))ok=false;}
else{center.x=W/2;center.y=H*.53;const rad=Math.min(W*.34,H*.34);hosts.forEach((d,i)=>{const a=-Math.PI/2+i*2*Math.PI/hosts.length;d.x=W/2+Math.cos(a)*rad;d.y=H*.53+Math.sin(a)*rad;if(!addTopoEdge(center.id,d.id))ok=false});}
if(!ok){clearTopology();return toast('تعذّر إنشاء كل الوصلات: تحقق من عدد منافذ الأجهزة أو أزل كبلات متعارضة')};topologyBroken=false;sel=hosts[0].id;log(`تم إنشاء طوبولوجيا ${({bus:'Bus (خطية)',ring:'Ring (حلقية)',star:'Star (نجمية)'})[topologyType]} باستخدام ${hosts.length} حواسيب.`,'ok');render()}
function breakBus(){if(!topologyBusId||topologyBroken)return;topologyBroken=true;log('انقطع الكبل الرئيسي في طوبولوجيا Bus؛ توقفت الاتصالات بين الأجهزة.','bad');toast('انقطاع الكبل الرئيسي: تعطلت الشبكة الخطية',0);render()}
function topologyPing(){const a=get(+$(`#topoFrom`).value),b=get(+$(`#topoTo`).value);if(!a||!b||a.id==b.id)return toast('اختر جهازين مختلفين لاختبار الاتصال');if(a.on===false||b.on===false){hot=[];toast('فشل Ping: تأكد من تشغيل الجهازين',0);return}const path=pth(bfs(a.id),b.id);if(!path){hot=[];toast('فشل Ping: لا يوجد مسار بين الجهازين في هذه الطوبولوجيا',0);showPacketLesson([a.id,b.id],false,false);render();return}hot=[];for(let i=1;i<path.length;i++)hot.push(path[i-1]+'-'+path[i]);showPacketLesson(path,true,true);log(`Topology Ping ${a.name} → ${b.name}: نجح عبر ${path.map(id=>get(id)?.name||'كبل الناقل').join(' ← ')}`,'ok');toast('نجح Ping: يوجد اتصال بين الجهازين',1);render()}
function render(){compute();nodes();renderTopologyPanel();if(kf){const n=$('.node[data-id="'+kf+'"]');n&&n.focus();kf=null}lines();ins();dkRender();ms();banner();$('#hint').style.display=D.length?'none':'grid'}
const ren=v=>{d0().name=v||'Device';render()};
function rm(){const d=d0();L=L.filter(l=>l.a!=d.id&&l.b!=d.id);if(d.t=='bus'){topologyBusId=null;topologyBroken=false;}D.forEach(x=>{if(x.w==d.id)x.w=null});D=D.filter(x=>x!=d);sel=null;pend=null;log(`تم حذف ${d.name}`);render()}
function rmL(id){if(String(id)[0]=='w'){const d=get(+String(id).slice(1));if(d){d.w=null;log(`انقطع اتصال ${d.name} بالواي فاي`)}}else{const edge=L.find(l=>l.id==id);if(edge?.topo&&topologyType=='ring'){topologyBroken=true;log('انقطعت وصلة في الحلقة Ring؛ تعطلت الحلقة كاملة في هذا النموذج.','bad')}L=L.filter(l=>l.id!=id);log('تم فصل الكبل')}render()}
function setR(k,v){const r=d0();if(k=='pw'&&v.length<8){toast('كلمة مرور الواي فاي 8 أحرف على الأقل');return render()}
r[k]=v;if(k=='pw'){if(v.length>=8&&/\d/.test(v)&&/\D/.test(v)&&!/^(.)\1+$/.test(v)&&v!='12345678')ev.pwch=1;else toast('كلمة مرور ضعيفة: امزج أحرفاً وأرقاماً ولا تكرّر حرفاً واحداً');D.forEach(x=>{if(x.w==r.id){x.w=null}});log('تغيّرت كلمة المرور: فُصلت كل الأجهزة، أعد الاتصال بالكلمة الجديدة.')}render()}
function togW(){const r=d0();r.wifi=!r.wifi;log(`${r.name}: الواي فاي ${r.wifi?'يعمل':'متوقف'}`);render()}
function nicOff(){d0().nic=false;d0().w=null;render()}
function pickW(id){const d=d0();d.pick=id;d.err='';render();$('#wp').focus()}
function conn(){const d=d0(),r=get(d.pick),v=$('#wp').value;
if(v===r.pw){d.wifiProfiles=d.wifiProfiles||{};d.wifiProfiles[r.id]=v;d.w=r.id;d.pick=null;d.err='';log(`انضم ${d.name} إلى «${r.ssid}»`,'ok')}else{d.err='كلمة المرور خاطئة. راجع الملصق على الراوتر وحاول ثانية.';log(`${d.name}: كلمة مرور خاطئة لـ «${r.ssid}»`,'bad')}render()}
function showPacketLesson(path,fl,received){const box=$('#packetHelp');if(!box)return;const names=path.map(id=>{const d=get(id);return d?d.name:'جهاز'});box.innerHTML=`<div><b> ماذا حدث للحزمة؟</b> ${received? 'وصل ردّ Ping بنجاح.':'لم يصل ردّ Ping.'}</div><div class="steps"><span>1. الحاسوب يرسل ICMP Echo Request</span><span>2. تمر الحزمة عبر: ${esc(names.join(' ← '))}</span><span>3. الوجهة تحاول إرسال Echo Reply</span><span>4. ${received?'يستقبل المصدر الردّ':'تحقق من سبب عدم الردّ'}</span></div>${fl?'<p style="margin:6px 0 0;color:var(--mu)">ملاحظة: قد يسبق Ping طلب ARP لمعرفة عنوان MAC للوجهة المحلية أو للبوابة.</p>':''}<div style="text-align:end;margin-top:5px"><button onclick="$('#packetHelp').hidden=true">إخفاء الشرح</button></div>`;box.hidden=false;clearTimeout(window.packetHelpTimer);window.packetHelpTimer=setTimeout(()=>box.hidden=true,10000)}
function doPing(){const d=d0(),raw=$('#pt').value.trim();if(!raw)return toast('اكتب ping أو ipconfig أو arp -a، أو عنوان IP الهدف');
if(/^net\s+view/i.test(raw)){co('> net view');const v=D.filter(x=>canSee(d,x));co('   Workgroup: '+wgOf(d));if(!v.length)co(d.disc?'   (no computers found) تحقق من مجموعة العمل ومن أن الجهاز الآخر فعّل اكتشاف الشبكة':'   Network discovery is off: فعّل اكتشاف الشبكة من مركز المشاركة');else v.forEach(x=>co('   \\\\'+x.name));return}
if(/^ipconfig/i.test(raw)){co('> ipconfig');co(`   Host Name . . . . . : ${d.name}`);co(`   DHCP Enabled. . . . : ${d.cfg&&d.cfg.m=='static'?'No':'Yes'}`);co(`   IPv4 Address. . . . : ${d.ip||'—'}`);co(`   Subnet Mask . . . . : ${d.mask||'—'}`);co(`   Default Gateway . . : ${d.gw||'—'}`);co(`   DNS Servers . . . . : ${d.dns||'—'}${d.dns2?'\n                         '+d.dns2:''}`);co(`   Physical Address. . : ${d.mac}`);return}
if(/^arp/i.test(raw)){co('> arp -a');const a=Object.entries(d.arp||{});if(!a.length)co('   (empty) أجرِ Ping أولاً ليتعلّم الجهاز عناوين MAC');else{co('   Internet Address     Physical Address');a.forEach(([k,v])=>co('   '+k.padEnd(20)+' '+v))}return}
const ip=raw.replace(/^ping\s+/i,'');
if(!d.ip)return toast(`${d.name}: لا يوجد رابط (لا كبل ولا واي فاي)`);
const t=D.find(x=>x.ip==ip&&x!=d)||D.find(x=>x.ip==ip);if(!t)return toast(`Ping ${ip}: لا يوجد أي جهاز بهذا العنوان`);
if(t==d)return toast('هذا عنوان جهازك نفسه: الاختبار يفحص بطاقتك فقط. جرّب جهازاً آخر');
if(d.cf)return toast(`${d.name}: تعارض عناوين IP: عنوانك ${d.ip} مستخدم أيضاً في جهاز آخر. غيّر أحدهما`);
if(t.cf)return toast(`Ping ${ip}: أكثر من جهاز يحمل هذا العنوان (تعارض IP): الردود غير موثوقة`);
const f=reach(d,t);if(f.e)return toast(pingErr(d,t,f.e));
if(t.t!='net'&&reach(t,d).e)return toast(`Ping ${ip}: انتهت المهلة. الطلب وصل لكن الردّ لا يعود: ${t.name} لا يعرف طريق العودة إليك (راجع القناع والبوابة عنده)`);
const p=f.p,hops=p.length-1,rc=p.slice(1,-1).filter(i=>get(i).t=='router').length,fl=l2learn(p);
let wl=0,wi=0;for(let i=0;i<hops;i++){const A=get(p[i]),B=get(p[i+1]);if(A.w==B.id||B.w==A.id){wi=1;wl=Math.max(wl,clamp((dist(A,B)/R-.7)*2,0,.6))}}
const ttl=(t.t=='router'||t.t=='nprinter'?64:128)-rc,out=[`> ping ${ip}`,`Pinging ${ip} with 32 bytes of data:`];let rcv=0,sum=0;
for(let i=0;i<4;i++){if(Math.random()<wl)out.push('Request timed out.');else{const tm=hops*2+(wi?5:0)+Math.floor(Math.random()*3)+(i==0&&fl?4:0);rcv++;sum+=tm;out.push(`Reply from ${ip}: bytes=32 time=${tm}ms TTL=${ttl}`)}}
out.push(`Ping statistics: Sent = 4, Received = ${rcv}, Lost = ${4-rcv} (${(4-rcv)*25}% loss)`);out.forEach(x=>co(x));
if(!rcv){log(`Ping ${ip} (${t.name}): لا ردود: الإشارة اللاسلكية ضعيفة جداً`,'bad');return toast('انتهت المهلة: كل الحزم ضاعت. قرّب الجهاز اللاسلكي من الراوتر')}
ev.ping=1;ev['p_'+t.t]=1;if(p.some(i=>get(i).t=='switch'))ev.psw=1;if(d.t=='laptop'&&t.t=='pc'){ev.lwids=ev.lwids||{};ev.lwids[t.id]=1;if(!t.w)ev.lw=1}if(rc>0){ev.rt=1;if(t.t!='net')ev.rtHost=1}
ms();pkt(p,fl);showPacketLesson(p,fl,rcv>0);hot=[];for(let i=0;i<hops;i++)hot.push(p[i]+'-'+p[i+1]);
log(`Ping ${ip} (${t.name}): ${rcv}/4 ردود، متوسط ${Math.round(sum/rcv)}ms، TTL=${ttl}، القفزات ${hops}${fl?'، ARP: تعلّمت الأجهزة عناوين MAC':''}`,'ok');lines();setTimeout(()=>{hot=[];lines()},1600)}
const wgOf=d=>d.wg||'WORKGROUP';
const usbTo=(d,x)=>L.some(l=>l.k=='usb'&&((l.a==d.id&&l.b==x.id)||(l.b==d.id&&l.a==x.id)));
const hostOk=(a,b)=>!!a.ip&&!!b.ip&&!a.cf&&!b.cf&&!reach(a,b).e&&!reach(b,a).e;
const canSee=(a,b)=>a!=b&&ends(b)&&!!a.disc&&!!b.disc&&wgOf(a)==wgOf(b)&&!!a.ip&&!!b.ip&&same(a.ip,a.mask,b.ip)&&hostOk(a,b);
const fol=d=>d.fo||(d.fo=[{n:'المستندات',f:['ملاحظات.txt'],sh:null}]);
const nowT=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'});
function resolve(a,t){const p=String(t||'').trim().replace(/^[\\\/]+/,'').split(/[\\\/]/),h=p[0];const x=ipn(h)!=null?D.find(y=>y!=a&&ends(y)&&y.ip==h):D.find(y=>y!=a&&ends(y)&&y.name.toLowerCase()==h.toLowerCase()&&y.ip&&a.ip&&same(a.ip,a.mask,y.ip));return{h:x,sh:p[1]||''}}
function shErr(a,h){if(!h)return 'تعذّر العثور على المسار. تحقّق من اسم الحاسوب أو عنوان IP (الأسماء تعمل داخل الشبكة نفسها فقط، أما عنوان IP فيعمل عبر الراوتر أيضاً)';if(!a.ip)return a.name+': لا يوجد رابط بالشبكة';if(h.on===false)return `تعذّر الوصول إلى ${h.name}: لا يردّ (قد يكون مطفأً)`;if(!hostOk(a,h))return `لا يوجد اتصال شبكي صالح بين ${a.name} و${h.name} (جرّب Ping وراجع تعارض العناوين)`;if(!h.fps)return `رُفض الوصول: ${h.name} لم يفعّل «مشاركة الملفات والطابعات»`;return ''}
function togSh(k){const d=d0();d[k]=k=='pps'?!ppsOn(d):!d[k];log(`${d.name}: ${{disc:'اكتشاف الشبكة',fps:'مشاركة الملفات والطابعات',pps:'المشاركة المحمية بكلمة مرور'}[k]} ${d[k]?'مفعّل':'متوقف'}`,'ok');ev['sh_'+k]=d[k]?1:ev['sh_'+k];render()}
function setWg(){const d=d0(),v=$('#wgi').value.trim().toUpperCase();if(!/^[A-Z0-9_-]{1,15}$/.test(v))return toast('اسم مجموعة العمل: أحرف لاتينية وأرقام فقط (حتى 15)');d.wg=v;log(`${d.name}: مجموعة العمل الآن ${v}`,'ok');ev.wg=1;render()}
const ppsOn=d=>d.pps!==false,accs=d=>d.acc||(d.acc=[]);
function credOk(a,h){if(!ppsOn(h))return true;const c=(a.cred&&a.cred[h.id])||(a.rcred&&a.rcred[h.id]);return !!c&&accs(h).some(x=>x.u.toLowerCase()==c.u.toLowerCase()&&x.p===c.p)}
function loginUI(d,h){return `<div class="note"><b> بيانات الاعتماد</b><br>يطلب <span dir="ltr">\\\\${esc(h.ip)}</span> (${esc(h.name)}) اسم مستخدم وكلمة مرور لحساب موجود على ${esc(h.name)} نفسه، وليس على هذا الحاسوب.</div><div class="row"><input id="lu" dir="ltr" placeholder="اسم المستخدم" autocomplete="off"><input id="lp" type="password" placeholder="كلمة المرور" autocomplete="off" onkeydown="if(event.key=='Enter')doLogin(${h.id})"></div><div class="row"><button id="lr" onclick="this.classList.toggle('on')" aria-pressed="false">☐ تذكّر بيانات الاعتماد</button></div><div class="row"><button class="pri" onclick="doLogin(${h.id})">دخول</button><button onclick="cancelLogin()">إلغاء</button></div>`}
function doLogin(hid){const d=d0(),h=get(hid),e=shErr(d,h);if(e)return toast(e);const u=$('#lu').value.trim(),pw=$('#lp').value,rem=$('#lr').classList.contains('on'),ac=accs(h).find(x=>x.u.toLowerCase()==u.toLowerCase()&&x.p===pw);h.alog=h.alog||[];h.alog.push({t:nowT(),u:u||'—',n:d.name,ip:d.ip,ok:!!ac});if(h.alog.length>20)h.alog.shift();
if(!ac){ev.shBad=1;ms();log(`${d.name} → ${h.name}: فشل تسجيل الدخول (${u||'—'})`);toast('اسم المستخدم أو كلمة المرور غير صحيحة');return render()}
d.cred=d.cred||{};d.cred[hid]={u:ac.u,p:pw};if(rem){d.rcred=d.rcred||{};d.rcred[hid]={u:ac.u,p:pw}}
ev.shLogin=1;log(`${d.name} → ${h.name}: دخول ناجح بحساب ${ac.u}`,'ok');const cp=d.cp;d.cp=null;if(cp&&cp.pid&&cp.h==hid)return addPr(hid,cp.pid);render()}
function cancelLogin(){const d=d0();d.cp=null;if(d.rv)d.rv=null;render()}
function addAcc(){const d=d0(),u=$('#acn').value.trim(),pw=$('#acp').value;if(!/^[A-Za-z0-9_-]{1,20}$/.test(u))return toast('اسم المستخدم: أحرف لاتينية وأرقام فقط (حتى 20)');if(!pw)return toast('اكتب كلمة مرور');const A=accs(d),x=A.find(y=>y.u.toLowerCase()==u.toLowerCase());if(x){x.p=pw;log(`${d.name}: غُيّرت كلمة مرور الحساب ${x.u}`,'ok')}else{A.push({u,p:pw});log(`${d.name}: أُنشئ الحساب ${u}`,'ok')}ev.acc=1;render()}
function delAcc(i){const d=d0(),x=accs(d).splice(i,1)[0];if(x)log(`${d.name}: حُذف الحساب ${x.u}`);render()}
function forgetCred(hid){const d=d0();if(d.rcred)delete d.rcred[hid];if(d.cred)delete d.cred[hid];render()}
function togPower(id){const d=get(id==null?sel:id);if(!d||!ends(d))return;d.on=(d.on===false);if(d.on===false){if(dkd==d.id){dkd=null;dka='';winStart=false;dkMax=false}d.cred={};D.forEach(x=>{if(x.cred)delete x.cred[d.id]});d.cp=null;d.rv=null}ev.pwr=1;d.powerCycle=d.powerCycle||{off:false,on:false};if(d.on===false)d.powerCycle.off=true;else d.powerCycle.on=true;ev['pwr_'+d.id]=d.on===false?'off':'on';log(`${d.name}: ${d.on===false?'أُطفئ الحاسوب (انقطعت الجلسات والمشاركات)':'شُغّل الحاسوب'}`,d.on===false?'':'ok');render();if(!$('#info').hidden)openInfo(d.id)}
function shUI(d){const b=(k,t)=>{const on=k=='pps'?ppsOn(d):d[k];return `<button class="${on?'on':''}" aria-pressed="${!!on}" onclick="togSh('${k}')">${on?'✓ مفعّل':'✗ متوقف'} · ${t}</button>`};
const A=accs(d),rc=Object.keys(d.rcred||{}).filter(k=>get(+k)),al=(d.alog||[]).slice(-6).reverse();
return `<div class="note">حساب محلي افتراضي لهذا الحاسوب: <b dir="ltr">student</b> · كلمة المرور: <b dir="ltr">student123</b>. يمكنك تغييرها أو إضافة حساب من هنا. تظهر كلمات المرور هنا بوضوح لأن هذا مختبر تعليمي لمحاكاة الشبكات.</div><div class="note"><b>للدخول من حاسوب آخر:</b> افتح Network أو File Explorer في الحاسوب الآخر، واختر هذا الحاسوب أو أدخل مساره مثل <span dir="ltr">\\\\192.168.1.10</span>. عندما تظهر نافذة بيانات الاعتماد، أدخل اسم المستخدم وكلمة المرور المعروضين هنا على <b>الحاسوب المستضيف</b> (هذا الجهاز)، وليس حساب الحاسوب الذي تستخدمه الآن. مثال: <span dir="ltr">student</span> / <span dir="ltr">student123</span>.</div><div class="note">يشبه «مركز الشبكة والمشاركة» في ويندوز. لكي تتبادل الأجهزة الطابعات والمجلدات: فعّل الخيارين في الجهازين، واجعل مجموعة العمل واحدة، وكونا في الشبكة نفسها، وأن يكون الحاسوب صاحب المشاركة <b>شغّالاً</b>.</div><div class="kv" dir="ltr">${row('Computer name',d.name)}${row('IP',d.ip||'—')}${row('Workgroup',wgOf(d))}</div><label style="display:block;margin-top:10px">مجموعة العمل (Workgroup)</label><div class="row" style="margin-top:4px"><input id="wgi" dir="ltr" value="${esc(wgOf(d))}" maxlength="15"><button onclick="setWg()">حفظ</button></div><div class="row">${b('disc','اكتشاف الشبكة')}</div><div class="row">${b('fps','مشاركة الملفات والطابعات')}</div><div class="row">${b('pps','المشاركة المحمية بكلمة مرور')}</div><div class="note">اكتشاف الشبكة: يرى الحاسوب الأجهزة الأخرى ويراه الآخرون (في الشبكة الفرعية نفسها وبمجموعة العمل نفسها). مشاركة الملفات والطابعات: تسمح للآخرين باستخدام طابعاتك ومجلداتك. المشاركة المحمية بكلمة مرور: متى فُعّلت طُلب من أي زائر اسم مستخدم وكلمة مرور لحساب على هذا الحاسوب، وإن أُوقفت دخل الجميع بلا بيانات (Everyone) وهذا أقل أماناً. ويمكنك دائماً كتابة المسار يدوياً: \\\\IP\\الاسم.</div>
<h4>حسابات هذا الحاسوب</h4>${A.length?A.map((x,i)=>`<div class="ap" style="cursor:default;align-items:flex-start"><span style="line-height:1.7"> <b dir="ltr">${esc(x.u)}</b><br><small>كلمة المرور / Password:</small> <b dir="ltr" style="user-select:text">${esc(x.p)}</b>${x.p.length<6?' <small style="color:#f59e0b"> ضعيفة</small>':''}</span><button onclick="delAcc(${i})" aria-label="حذف الحساب ${esc(x.u)}">حذف</button></div>`).join(''):'<div class="note">لا توجد حسابات.</div>'}${ppsOn(d)&&d.fps&&!A.length?'<div class="err">المشاركة المحمية مفعّلة ولا توجد أي حسابات: لن يستطيع أحد الدخول إلى مجلداتك وطابعاتك. أنشئ حساباً أو أوقف الحماية.</div>':''}<div class="row"><input id="acn" dir="ltr" placeholder="اسم المستخدم" maxlength="20" autocomplete="off"><input id="acp" type="password" placeholder="كلمة المرور" maxlength="30" autocomplete="new-password"></div><div class="row"><button onclick="addAcc()"> إضافة / تغيير كلمة المرور</button></div>
${rc.length?'<h4>بيانات اعتماد محفوظة</h4>'+rc.map(k=>`<div class="ap" style="cursor:default"><span dir="ltr">\\\\${esc(get(+k).name)} · ${esc(d.rcred[k].u)}</span><button onclick="forgetCred(${k})">نسيان</button></div>`).join(''):''}
${al.length?'<h4>سجل الدخول إلى هذا الحاسوب</h4><div class="note" style="font-size:12px">'+al.map(x=>`${x.t} · ${esc(x.u)} من ${esc(x.n)} (${esc(x.ip||'—')}) · ${x.ok?'✓ نجح':'✗ فشل'}`).join('<br>')+'</div>':''}`}
function sharePr(pid){const d=d0();if(!d.fps)return toast('فعّل «مشاركة الملفات والطابعات» من  مركز المشاركة أولاً');const n=$('#psn'+pid).value.trim();if(!/^[A-Za-z0-9_-]{1,20}$/.test(n))return toast('اسم المشاركة: أحرف لاتينية وأرقام فقط');if(Object.values(d.ps||{}).some(x=>x.toLowerCase()==n.toLowerCase()))return toast('هذا الاسم مستخدم لمشاركة أخرى');d.ps=d.ps||{};d.ps[pid]=n;ev.prShare=1;log(`${d.name}: شارك الطابعة ${get(pid).name} باسم ${n}`,'ok');render()}
function unsharePr(pid){const d=d0();if(d.ps)delete d.ps[pid];log(`${d.name}: أوقف مشاركة ${get(pid).name}`);render()}
function addPr(hid,pid){const d=d0(),h=get(hid),e=shErr(d,h);if(e)return toast(e);if(!(h.ps&&h.ps[pid])||!usbTo(h,get(pid)))return toast('هذه الطابعة لم تعد مشتركة');if(!credOk(d,h)){d.cp={h:hid,pid};ev.shAsk=1;toast(`${h.name} يطلب اسم مستخدم وكلمة مرور`);return render()}d.rpr=d.rpr||[];if(!d.rpr.some(x=>x.p==pid))d.rpr.push({h:hid,p:pid});ev.prAdd=1;log(`${d.name}: أضاف الطابعة ${get(pid).name} من ${h.name}`,'ok');toast(`أُضيفت ${get(pid).name} من ${h.name}. جرّب الطباعة عليها`,1);render()}
function addNp(pid){const d=d0(),x=get(pid);if(!x||x.t!='nprinter')return;if(!d.ip||!hostOk(d,x))return toast(`لا يوجد اتصال شبكي صالح بين ${d.name} و${x.name} (جرّب Ping)`);d.npr=d.npr||[];if(!d.npr.includes(pid))d.npr.push(pid);ev.npAdd=1;log(`${d.name}: أضاف طابعة الشبكة ${x.name} (${x.ip})`,'ok');toast(`أُضيفت ${x.name}. جرّب الطباعة عليها`,1);render()}
function rmPr(pid){const d=d0();d.npr=(d.npr||[]).filter(i=>i!=pid);d.rpr=(d.rpr||[]).filter(r=>r.p!=pid);log(`${d.name}: أزال الطابعة ${get(pid).name}`);render()}
function addPrPath(){const d=d0(),raw=$('#pa').value.trim();if(!raw)return toast('اكتب عنوان IP طابعة الشبكة أو مسار الطابعة المشتركة \\\\IP\\الاسم');const bad=m=>{ev.prfail=1;ms();toast(m)};
if(ipn(raw)!=null){const x=D.find(y=>y.t=='nprinter'&&y.ip==raw);if(!x)return bad(`لا توجد طابعة شبكة بالعنوان ${raw}`);return addNp(x.id)}
const r=resolve(d,raw),e=shErr(d,r.h);if(e)return bad(e);if(!r.sh)return bad('أضف اسم الطابعة المشتركة بعد اسم الحاسوب: \\\\IP\\الاسم');const pid=Object.keys(r.h.ps||{}).find(k=>r.h.ps[k].toLowerCase()==r.sh.toLowerCase());if(!pid||!usbTo(r.h,get(+pid)))return bad(`لا توجد طابعة مشتركة باسم ${r.sh} على ${r.h.name}. يجب أن يشاركها صاحبها أولاً`);addPr(r.h.id,+pid)}
function prnUI(d){const loc=D.filter(x=>x.t=='printer'&&usbTo(d,x));let h='';
if(loc.length){h+='<h4>طابعات موصولة بهذا الحاسوب (USB)</h4>'+loc.map(x=>{const s=d.ps&&d.ps[x.id];return `<div class="ap" style="cursor:default"><span><b>${esc(x.name)}</b><br><small style="color:${s?'var(--ok)':'var(--mu)'}">${s?'مشتركة: \\\\'+esc(d.ip||d.name)+'\\'+esc(s):'غير مشتركة'}</small></span>${s?`<button onclick="unsharePr(${x.id})">إيقاف المشاركة</button>`:''}</div>${s?'':`<div class="row"><input id="psn${x.id}" dir="ltr" value="Printer${x.id}" aria-label="اسم المشاركة"><button onclick="sharePr(${x.id})">مشاركة</button></div>`}`}).join('')+(d.fps?'':'<div class="note">مشاركة الطابعة تتطلب تفعيل «مشاركة الملفات والطابعات» من  مركز المشاركة.</div>')}
const mine=[...loc.map(x=>({x,t:'USB'})),...(d.npr||[]).filter(i=>get(i)).map(i=>({x:get(i),t:'شبكة · '+get(i).ip,r:1})),...(d.rpr||[]).filter(r=>get(r.p)&&get(r.h)).map(r=>({x:get(r.p),t:'مشتركة من '+get(r.h).name,r:1}))];
h+='<h4>الطابعات المثبتة على هذا الحاسوب</h4>'+(mine.length?mine.map(m=>`<div class="row"><button style="flex:1" onclick="doPrint(${m.x.id})"> اطبع صفحة اختبار على ${esc(m.x.name)} (${esc(m.t)})</button>${m.r?`<button onclick="rmPr(${m.x.id})" aria-label="إزالة الطابعة">✕</button>`:''}</div>`).join(''):'<div class="note">لا توجد طابعات. كما في ويندوز، لا تظهر الطابعة هنا إلا بعد إضافتها: طابعة USB تُثبَّت عند توصيلها بهذا الحاسوب، أما طابعات الشبكة والطابعات المشتركة فتُضاف من «إضافة طابعة» أدناه.</div>');
const avN=D.filter(x=>x.t=='nprinter'&&d.disc&&d.ip&&x.ip&&same(d.ip,d.mask,x.ip)&&hostOk(d,x)&&!(d.npr||[]).includes(x.id));
const avS=[];D.forEach(x=>{if(canSee(d,x)&&x.fps&&x.ps)Object.keys(x.ps).forEach(k=>{const q=get(+k);if(q&&usbTo(x,q)&&!(d.rpr||[]).some(y=>y.p==+k))avS.push([x,+k])})});
h+='<h4>إضافة طابعة</h4>'+((d.cp&&d.cp.pid&&get(d.cp.h))?loginUI(d,get(d.cp.h)):'')+((avN.length||avS.length)?avN.map(x=>`<div class="row"><button style="width:100%" onclick="addNp(${x.id})"> ${esc(x.name)} · طابعة شبكة (${esc(x.ip)})</button></div>`).join('')+avS.map(a=>`<div class="row"><button style="width:100%" onclick="addPr(${a[0].id},${a[1]})"> ${esc(get(a[1]).name)} · مشتركة على ${esc(a[0].name)}</button></div>`).join(''):`<div class="note">${d.disc?'لا توجد طابعات ظاهرة الآن. تأكد أن طابعة الشبكة موصولة بالشبكة نفسها، وأن الطابعة المشتركة فعّل صاحبها اكتشاف الشبكة ومشاركة الملفات والطابعات ومجموعة العمل نفسها.':'اكتشاف الشبكة متوقف على هذا الحاسوب فلا يرى الطابعات. فعّله من  مركز المشاركة، أو اكتب العنوان يدوياً.'}</div>`);
return h+`<div class="note">يدوياً: عنوان IP لطابعة الشبكة، أو مسار طابعة مشتركة.</div><div class="row"><input id="pa" dir="ltr" placeholder="192.168.1.12  أو  \\\\192.168.1.10\\Printer5" onkeydown="if(event.key=='Enter')addPrPath()"><button onclick="addPrPath()">إضافة</button></div>`}
function plUI(p){const a=p.pl||[];return `<h4>أوراق الطباعة · Print queue</h4>`+(a.length?`<div class="note" style="font-size:12px">${a.slice().reverse().map((x,i)=>`<div class="row"><span>${x.file?' '+esc(x.file):' صفحة اختبار'} · ${esc(x.f)} · ${esc(x.t)}</span>${`<button onclick="inspectPrinted(${p.id},${a.length-1-i})">معاينة الورقة</button>`}</div>`).join('')}</div>`:'<div class="note">لا توجد مهام طباعة بعد.</div>')}
function inspectPrinted(pid,i){const p=get(pid),job=p&&p.pl&&p.pl[i];if(job)showPaper(job)}
function doPrint(pid,fileName){const d=d0(),p=get(pid);let ok=false,how='',why='',via=null;const docContent=fileName?(txtMap(d)[fileName]||''):'';
if(p.t=='printer'){if(usbTo(d,p)){ok=true;how='كبل USB مباشر'}else{const r=(d.rpr||[]).find(x=>x.p==pid),h=r&&get(r.h);if(h){const e=shErr(d,h);if(e)why=e;else if(!(h.ps&&h.ps[pid])||!usbTo(h,p))why=`${h.name} لم تعد تشارك ${p.name}`;else if(!credOk(d,h))why=`${h.name} يطلب تسجيل الدخول من جديد (تغيّرت بيانات الاعتماد): أزل الطابعة وأضفها ثانية`;else{ok=true;via=h;how=`عبر مشاركة ${h.name}`}}}}
else if(!(d.npr||[]).includes(pid))why=`${p.name} غير مضافة على ${d.name}: أضفها أولاً من  الطابعات ← إضافة طابعة`;else{ok=!d.cf&&!p.cf&&!reach(d,p).e&&!reach(p,d).e;how='عبر الشبكة'}
if(ok){p.pl=p.pl||[];p.pl.push({t:nowT(),f:d.name,ip:d.ip||'—',h:how});if(fileName){p.pl[p.pl.length-1].file=fileName;p.pl[p.pl.length-1].content=docContent;}if(p.pl.length>30)p.pl.shift();ev['pr_'+p.t]=1;if(via)ev.prShared=1;log(`طباعة: ${d.name} → ${p.name} (${how})`,'ok');ms()}else if(p.t=='printer'){ev.prfail=1;ms()}
toast(ok?(fileName?`تم إرسال ${fileName} إلى ${p.name}`:`أُرسلت صفحة الاختبار من ${d.name} إلى ${p.name}${via?' عبر '+via.name:''}`):(why||`${p.name} غير متاحة من ${d.name}. شاركها من الحاسوب الموصولة به ثم أضفها هنا`),ok);render();if(ok&&fileName)showPaper(p.pl[p.pl.length-1])}
function printTxt(){const d=d0(),pid=+$('#txtprinter').value,name=d.openTxt||'مستند.txt';txtMap(d)[name]=$('#txtbody').value;doPrint(pid,name)}
function showPaper(job){let layer=$('#paperPreview');if(!layer){layer=document.createElement('div');layer.id='paperPreview';layer.style.cssText='position:fixed;inset:0;background:#000b;z-index:10000;overflow:auto;padding:20px';document.body.appendChild(layer)}layer.innerHTML=`<div style="max-width:780px;margin:20px auto;background:#eef2f6;padding:12px;border-radius:5px;box-shadow:0 20px 70px #0008"><div class="row"><b> Print preview · ${esc(job.file||'Test page')}</b><button onclick="$('#paperPreview').remove()">إغلاق</button></div><div class="paper-sheet"><h3>${esc(job.file||'Test page')}</h3><div class="paper-meta">Printed from ${esc(job.f||'Computer')} · ${esc(job.t||'')} · NetLab virtual printer</div>${esc(job.content||'NetLab printer test page\\n\\nThe printer is working correctly.')}</div><div class="row"><button class="pri" onclick="window.print()">طباعة / حفظ PDF</button><button onclick="$('#paperPreview').remove()">إغلاق المعاينة</button></div></div>`}
function shF(i){const d=d0();if(!d.fps)return toast('فعّل «مشاركة الملفات والطابعات» من  مركز المشاركة أولاً');const n=$('#fn'+i).value.trim();if(!/^[A-Za-z0-9_-]{1,20}$/.test(n))return toast('اسم المشاركة: أحرف لاتينية وأرقام فقط');if(fol(d).some(f=>f.sh&&f.sh.n.toLowerCase()==n.toLowerCase()))return toast('هذا الاسم مستخدم لمشاركة أخرى');fol(d)[i].sh={n,rw:$('#fp'+i).value=='rw',lg:[]};ev.flShare=1;log(`${d.name}: شارك المجلد ${fol(d)[i].n} باسم ${n}`,'ok');render()}
function unshF(i){const d=d0();fol(d)[i].sh=null;log(`${d.name}: أوقف مشاركة ${fol(d)[i].n}`);render()}
function addFile(i){const f=fol(d0())[i];f.f.push('ملف'+(f.f.length+1)+'.txt');render()}
function addFolder(){const d=d0(),n=$('#nfd').value.trim();if(!n)return toast('اكتب اسم المجلد');fol(d).push({n,f:[],sh:null});render()}
function rvHost(id){d0().rv={h:id};render()}
function rvBack(){const d=d0();d.rv=d.rv&&d.rv.i!=null?{h:d.rv.h}:null;render()}
function rvOpen(hid,i){const d=d0(),h=get(hid);d.rv={h:hid,i};if(!shErr(d,h)&&credOk(d,h)){const f=fol(h)[i];if(f&&f.sh){f.sh.lg.push(`${nowT()} · ${d.name} (${d.ip}) فتح المجلد`);ev.flOpen=1}}render()}
function rvPath(){const d=d0(),r=resolve(d,$('#fpth').value),e=shErr(d,r.h);if(e)return toast(e);if(!credOk(d,r.h)){d.rv={h:r.h.id};return render()}if(r.sh){const F=fol(r.h),i=F.findIndex(f=>f.sh&&f.sh.n.toLowerCase()==r.sh.toLowerCase());if(i<0)return toast(`لا يوجد مجلد مشترك باسم ${r.sh} على ${r.h.name}`);return rvOpen(r.h.id,i)}d.rv={h:r.h.id};render()}
function rvAdd(){const d=d0(),rv=d.rv,h=rv&&get(rv.h),e=h?shErr(d,h):'تعذّر الوصول';if(e)return toast(e);if(!credOk(d,h))return render();const f=fol(h)[rv.i];if(!f||!f.sh)return toast('لم يعد المجلد مشتركاً');if(!f.sh.rw){f.sh.lg.push(`${nowT()} · ${d.name} (${d.ip}) محاولة كتابة مرفوضة`);ev.flDeny=1;toast('رُفض الوصول: المجلد مشترك للقراءة فقط. صاحبه يجب أن يمنح «قراءة وكتابة»');return render()}const n='من-'+d.name+'-'+(f.f.length+1)+'.txt';f.f.push(n);f.sh.lg.push(`${nowT()} · ${d.name} (${d.ip}) أضاف ${n}`);ev.flWrite=1;toast('تم نسخ الملف إلى '+h.name,1);render()}
function rvUI(d){const rv=d.rv;
if(rv){const h=get(rv.h);if(h){const e=shErr(d,h),bk='<div class="row"><button onclick="rvBack()">رجوع</button></div>';
if(e)return `<div class="err">${esc(e)}</div>${bk}`;
if(!credOk(d,h))return loginUI(d,h)+bk;
if(rv.i==null){const F=fol(h);return `<div class="note" dir="ltr">\\\\${esc(h.ip)} (${esc(h.name)})</div>`+(F.some(f=>f.sh)?F.map((f,i)=>f.sh?`<div class="row"><button style="width:100%" onclick="rvOpen(${h.id},${i})"> ${esc(f.sh.n)} · ${f.sh.rw?'قراءة وكتابة':'قراءة فقط'}</button></div>`:'').join(''):'<div class="note">لا توجد مجلدات مشتركة على هذا الحاسوب.</div>')+bk}
const f=fol(h)[rv.i];if(!f||!f.sh)return `<div class="err">لم يعد هذا المجلد مشتركاً.</div>${bk}`;
return `<div class="note" dir="ltr">\\\\${esc(h.ip)}\\${esc(f.sh.n)} · ${f.sh.rw?'Read/Write':'Read only'}</div><div class="note">${f.f.length?f.f.map(esc).join('<br>'):'فارغ'}</div><div class="row"><button class="pri" onclick="rvAdd()"> نسخ ملف إلى هذا المجلد</button></div>${bk}`}d.rv=null}
const hs=D.filter(x=>canSee(d,x));
return (hs.length?hs.map(x=>`<div class="row"><button style="width:100%" onclick="rvHost(${x.id})"> ${esc(x.name)}</button></div>`).join(''):`<div class="note">${d.disc?'لا توجد أجهزة ظاهرة في مجموعة العمل '+esc(wgOf(d))+'. تأكد أن الجهاز الآخر فعّل اكتشاف الشبكة وله مجموعة العمل نفسها وهو في الشبكة نفسها.':'اكتشاف الشبكة متوقف: فعّله من  مركز المشاركة لترى الأجهزة، أو اكتب المسار يدوياً.'}</div>`)+`<div class="row"><input id="fpth" dir="ltr" placeholder="\\\\192.168.1.10\\Docs" onkeydown="if(event.key=='Enter')rvPath()"><button onclick="rvPath()">فتح</button></div>`}
function txtMap(d){return d.txtFiles||(d.txtFiles={'ملاحظات.txt':'Welcome to NetLab.\nThis is a plain text document.'})}
function safeTxtName(v){v=String(v||'').trim();if(!v)return '';if(!/^[\w\u0600-\u06FF .()-]{1,48}$/u.test(v))return '';return /\.txt$/i.test(v)?v:v+'.txt'}
function newTxt(){const d=d0(),name=safeTxtName($('#newtxtname')?.value||'مستند جديد.txt');if(!name)return toast('اسم الملف غير صالح');if(Object.prototype.hasOwnProperty.call(txtMap(d),name))return toast('يوجد ملف بهذا الاسم');txtMap(d)[name]='';d.openTxt=name;dka='txt';render()}
function openTxt(name){const d=d0();if(!Object.prototype.hasOwnProperty.call(txtMap(d),name))txtMap(d)[name]='';d.openTxt=name;dka='txt';render()}
function saveTxt(){const d=d0(),name=d.openTxt;if(!name)return;txtMap(d)[name]=$('#txtbody').value;toast('تم حفظ '+name,1);render()}
function txtEditorUI(d){const name=d.openTxt||Object.keys(txtMap(d))[0];d.openTxt=name;const files=txtMap(d),printers=[...D.filter(x=>x.t=='printer'&&usbTo(d,x)),...(d.npr||[]).map(id=>get(id)).filter(Boolean),...(d.rpr||[]).map(x=>get(x.p)).filter(Boolean)];return `<div class="notepad"><div class="np-tabs"><button class="np-tab active" title="${esc(name)}">📝　${esc(name)}　<span>×</span></button><button class="np-tab-add" title="New tab" onclick="newNotepadTab()">＋</button></div><div class="np-menu"><button onclick="saveTxt()">File</button><button onclick="document.querySelector('#txtbody').select()">Edit</button><span>Plain text</span></div><div class="np-filebar"><span class="np-fileicon">📝</span><input id="txtname" dir="auto" value="${esc(name)}" aria-label="اسم الملف"><button onclick="renameTxt()">Rename</button><button class="pri" onclick="saveTxt()">Save</button><button onclick="dka='fl';render()">Open folder</button></div><textarea id="txtbody" spellcheck="false" aria-label="محتوى الملف النصي" placeholder="Start typing">${esc(files[name]||'')}</textarea><div class="np-status"><span>Plain text</span><span>Ln 1, Col 1</span><span>UTF-8</span></div><details class="np-print"><summary>Print this document</summary>${printers.length?`<div class="row"><select id="txtprinter">${printers.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select><button class="pri" onclick="printTxt()">Print</button></div>`:'<div class="note">No printer is installed on this computer.</div>'}</details></div>`}
function newNotepadTab(){const d=d0(),files=txtMap(d);let name='New text document.txt',i=2;while(Object.prototype.hasOwnProperty.call(files,name))name=`New text document (${i++}).txt`;files[name]='';d.openTxt=name;render()}
function renameTxt(){const d=d0(),old=d.openTxt,n=safeTxtName($('#txtname').value);if(!n)return toast('اسم الملف غير صالح');if(n!==old&&Object.prototype.hasOwnProperty.call(txtMap(d),n))return toast('يوجد ملف بهذا الاسم');txtMap(d)[n]=txtMap(d)[old]||'';if(n!==old){delete txtMap(d)[old];fol(d).forEach(f=>{const j=f.f.indexOf(old);if(j>=0)f.f[j]=n})}d.openTxt=n;render()}
function explorerOpenFolder(i){const d=d0();d.explorerFolder=i;render()}
function explorerBack(){const d=d0();d.explorerFolder=null;render()}
function setSettingsPage(page){const d=d0();if(!d)return;d.settingsPage=page;render()}
function settingsUI(d){const pages=[['system','🖥','System'],['network','🌐','Network & internet'],['sharing','🔗','Sharing'],['devices','🖨','Devices'],['about','ⓘ','About']];const page=d.settingsPage||'system';let body=page==='network'?`<div class="settings-heading"><small>Settings</small><h2>Network & internet</h2></div>${ipUI(d)}<h3>Wi-Fi</h3>${wifiUI(d)}`:page==='sharing'?shUI(d):page==='devices'?prnUI(d):page==='about'?`<div class="settings-heading"><small>System</small><h2>About this PC</h2></div><div class="settings-card"><h3>${esc(d.name)}</h3><p>NetLab virtual computer</p><div class="kv">${row('Computer name',d.name)}${row('IP address',d.ip||'Not connected')}${row('Workgroup',wgOf(d))}${row('Status',d.on===false?'Shut down':'Running')}</div></div>`:`<div class="settings-heading"><small>System</small><h2>System</h2><p>Display, sound, notifications, power and network controls for this computer.</p></div><div class="settings-card"><h3>Computer</h3><p><b>${esc(d.name)}</b><br>${esc(netLabel(d))}</p><button onclick="setSettingsPage('about')">View PC information　›</button></div><div class="settings-card"><h3>Power</h3><p>Turn this simulated computer off or back on.</p><button onclick="togPower(${d.id})">${d.on===false?'Turn on':'Shut down'}</button></div><div class="settings-card"><h3>Network</h3><p>${esc(netLabel(d))}</p><button onclick="setSettingsPage('network')">Open network settings　›</button></div>`;return `<div class="settings"><aside class="settings-side"><div class="settings-search">⌕ <input placeholder="Find a setting"></div><div class="settings-user">👤　<b>${esc(d.name)}</b></div>${pages.map(([k,ic,n])=>`<button class="${page===k?'active':''}" onclick="setSettingsPage('${k}')"><span>${ic}</span>${n}</button>`).join('')}</aside><section class="settings-main">${body}</section></div>`}
function explorerCreateFolder(){const d=d0(),n=$('#nfd')?.value.trim();if(!n)return toast('اكتب اسم المجلد');if(fol(d).some(f=>f.n.toLowerCase()===n.toLowerCase()))return toast('يوجد مجلد بهذا الاسم');fol(d).push({n,f:[],sh:null});render()}
function explorerCreateFile(){const d=d0(),n=safeTxtName($('#newtxtname')?.value);if(!n)return toast('اسم الملف غير صالح');if(Object.prototype.hasOwnProperty.call(txtMap(d),n))return toast('يوجد ملف بهذا الاسم');txtMap(d)[n]='';const f=d.explorerFolder==null?null:fol(d)[d.explorerFolder];if(f)f.f.push(n);d.openTxt=n;dka='txt';render()}
function flUI(d){const files=txtMap(d),F=fol(d),i=d.explorerFolder,f=i==null?null:F[i];if(i!=null&&!f){d.explorerFolder=null;return flUI(d)}const dirs=F.map((x,j)=>`<div class="explorer-item folder-item" role="button" tabindex="0" ondblclick="explorerOpenFolder(${j})" onclick="this.classList.toggle('picked')"><span class="explorer-icon">📁</span><span class="explorer-name">${esc(x.n)}</span><span>File folder</span><span>—</span><span>${x.sh?'Shared':'Local'}</span><span class="explorer-actions"><button onclick="event.stopPropagation();explorerOpenFolder(${j})">Open</button></span></div>`).join('');const names=i==null?Object.keys(files):f.f;const docs=names.map(n=>`<div class="explorer-item" role="button" tabindex="0" ondblclick="openTxt('${esc(n).replace(/'/g,"\\'")}')" onclick="this.classList.toggle('picked')"><span class="explorer-icon">📄</span><span class="explorer-name">${esc(n)}</span><span>Text Document</span><span>${(files[n]||'').length} bytes</span><span>Local</span><span class="explorer-actions"><button onclick="event.stopPropagation();openTxt('${esc(n).replace(/'/g,"\\'")}')">Open</button></span></div>`).join('');const share=f?.sh?`<div class="explorer-share">Shared as \\\\${esc(d.ip||d.name)}\\${esc(f.sh.n)} · ${f.sh.rw?'Read and write':'Read only'} <button onclick="unshF(${i})">Stop sharing</button></div>`:f?`<div class="explorer-share"><label>Share this folder</label><input id="fn${i}" dir="ltr" value="${esc(f.n)}" aria-label="Share name"><select id="fp${i}"><option value="r">Read only</option><option value="rw">Read and write</option></select><button onclick="shF(${i})">Share</button></div>`:'';return `<div class="explorer"><div class="explorer-tabstrip"><button class="explorer-tab active">📁　${i==null?'Documents':esc(f.n)} <span>×</span></button><button class="explorer-tab-add" title="New tab">＋</button></div><div class="explorer-tools"><button onclick="explorerBack()" ${i==null?'disabled':''} title="Back">←</button><button onclick="explorerBack()" ${i==null?'disabled':''} title="Up">↑</button><button onclick="render()" title="Refresh">↻</button><div class="explorer-address"><span>This PC</span><span>›</span><span>${i==null?'Documents':esc(f.n)}</span></div><input class="explorer-search" placeholder="Search ${i==null?'Documents':esc(f.n)}" oninput="const q=this.value.toLowerCase();this.closest('.explorer').querySelectorAll('.explorer-item').forEach(x=>x.hidden=!x.innerText.toLowerCase().includes(q))"></div><div class="explorer-toolbar"><details class="explorer-new"><summary>＋ New</summary><div><label>Folder name<input id="nfd" placeholder="New folder"></label><button onclick="explorerCreateFolder()">Create folder</button><label>Text file name<input id="newtxtname" value="New text document.txt"></label><button onclick="explorerCreateFile()">Create and open</button></div></details><button onclick="render()">Sort</button><button onclick="render()">View</button><span>${names.length+(i==null?F.length:0)} items</span></div><div class="explorer-layout"><aside><b>Quick access</b><button class="${i==null?'active':''}" onclick="explorerBack()">🏠　Documents</button><div class="explorer-nav-label">This PC</div><button onclick="explorerBack()">💻　${esc(d.name)}</button><button class="${i!=null?'active':''}" onclick="explorerBack()">📁　Documents</button><button onclick="dka='sh';render()">🌐　Network</button></aside><section class="explorer-files"><div class="explorer-head"><span>Name</span><span>Type</span><span>Size</span><span>Sharing</span><span>Actions</span></div>${i==null?dirs:''}${docs}${(names.length+(i==null?F.length:0))?'':'<div class="explorer-empty">This folder is empty</div>'}${share}</section></div><div class="explorer-status">${names.length+(i==null?F.length:0)} items</div></div>`}
function load(){D=[];L=[];topologyBusId=null;topologyBroken=false;uid=1;nums={};sel=null;pend=null;ev={};hot=[];const W=cv.clientWidth,H=window.nlVisH?nlVisH():cv.clientHeight,m=(t,x,y)=>mk(t,clamp(Math.round(W*x),48,W-48),clamp(Math.round(H*y),44,H-44));
const nar=W<520,sh=H<420,r=m('router',.5,nar?.1:sh?.14:.17),s=m('switch',.5,nar?.36:sh?.5:.46),a=m('pc',nar?.17:.22,nar?.62:sh?.78:.76),b=m('pc',nar?.5:.4,nar?.7:sh?.82:.82),n=m('nprinter',nar?.83:.62,nar?.62:.82),p=m('printer',nar?.17:.07,nar?.86:.62),l=m('laptop',nar?.82:.8,nar?.2:.3);
r.ssid=r.def.ssid='School-WiFi';[[r,s],[s,a],[s,b],[s,n],[a,p]].forEach(x=>link(x[0].id,x[1].id));sel=l.id;
log('تم تحميل المثال. اقرأ ملصق الراوتر ثم من المحمول: سطح المكتب ← واي فاي ← School-WiFi.');render()}
let cableTimer=null;function cableTimeout(){clearTimeout(cableTimer);cableTimer=setTimeout(()=>{if(mode=='cab'){setMode('sel');toast('انتهت مهلة وضع الكبل؛ عاد إلى التحريك',1)}},10000)}
function setMode(m){clearTimeout(cableTimer);mode=m;pend=null;$('#bSel').classList.toggle('on',m=='sel');document.querySelectorAll('.pi[data-cab]').forEach(e=>{const on=m=='cab'&&e.dataset.cab==ctype;e.classList.toggle('on',on);e.setAttribute('aria-pressed',on)});cv.classList.toggle('cab',m=='cab');if(m=='cab'){log(CAB[ctype].n+': اختر جهازين لإضافة كبل واحد خلال 10 ثوانٍ');cableTimeout()}render()}
function setCab(k){if(mode=='cab'&&ctype==k)setMode('sel');else{ctype=k;setMode('cab')}}
$('#bSel').onclick=()=>setMode('sel');$('#pal').addEventListener('click',e=>{const p=e.target.closest('.pi[data-cab]');if(p)setCab(p.dataset.cab)});$('#bEx').onclick=load;
$('#bClr').onclick=()=>{D=[];L=[];topologyBusId=null;topologyBroken=false;nums={};uid=1;sel=null;pend=null;ev={};hot=[];log('تم مسح لوحة العمل');render()};
$('#pal').innerHTML=Object.keys(CAB).map(k=>`<div class="pi" data-cab="${k}" tabindex="0" role="button" aria-pressed="false" title="${CAB[k].n}: ${CAB[k].i}" aria-label="${CAB[k].n}. ${CAB[k].i}" style="--c:hsl(${CAB[k].h} ${CAB[k].s}% 60%)">${ico('cab_'+k,34)}<span>${CAB[k].n}</span></div>`).join('')+'<div class="psep">الأجهزة</div>'+Object.keys(T).filter(t=>t!='bus').map(t=>`<div class="pi" data-t="${t}" tabindex="0" role="button" title="${T[t].n} · ${NM[t][0]} · ${NM[t][1]}: ${INFO[t]}" aria-label="أضف ${T[t].n}. ${INFO[t]}" style="--c:hsl(${T[t].h} 85% 60%)">${ico(t,34)}<span>${T[t].n}</span></div>`).join('');
let dr=null,gh=null;
let lastNodeClick={id:0,t:0};
$('#nodes').addEventListener('pointerdown',e=>{const n=e.target.closest('.node');if(!n)return;const d=get(+n.dataset.id);dr={d,n,sx:e.clientX,sy:e.clientY,ox:d.x,oy:d.y,mv:0}});
$('#pal').addEventListener('pointerdown',e=>{const p=e.target.closest('.pi');if(!p||p.dataset.cab)return;e.preventDefault();const t=p.dataset.t,el=document.createElement('div');el.className='ghost';el.style.setProperty('--c',`hsl(${T[t].h} 85% 60%)`);el.innerHTML=ico(t,44);el.style.left=e.clientX+'px';el.style.top=e.clientY+'px';el.style.display='none';document.body.appendChild(el);gh={t,el,sx:e.clientX,sy:e.clientY,mv:0}});
cv.addEventListener('pointerdown',e=>{if(e.target.closest('.node')||e.target.classList.contains('hit')||e.target.closest('#hint button'))return;sel=null;pend=null;render()});
addEventListener('pointermove',e=>{
if(dr){const dx=e.clientX-dr.sx,dy=e.clientY-dr.sy;if(Math.hypot(dx,dy)>(e.pointerType=='touch'?10:4))dr.mv=1;
if(dr.mv){dr.d.x=clamp(dr.ox+dx,48,cv.clientWidth-48);dr.d.y=clamp(dr.oy+dy,40,cv.clientHeight-40);dr.n.style.left=dr.d.x+'px';dr.n.style.top=dr.d.y+'px';lines()}}
if(gh){gh.el.style.left=e.clientX+'px';gh.el.style.top=e.clientY+'px';if(Math.hypot(e.clientX-gh.sx,e.clientY-gh.sy)>(e.pointerType=='touch'?10:5)){gh.mv=1;gh.el.style.display=''}}});
addEventListener('pointerup',e=>{
if(dr){const{d,mv}=dr;dr=null;
if(!mv&&mode=='cab'){if(pend==null){pend=d.id;cableTimeout()}else{link(pend,d.id,ctype);pend=null;setMode('sel');return}}
if(!mv&&mode=='sel'){lastNodeClick={id:d.id,t:Date.now()};sel=d.id;render();openInfo(d.id);return}sel=d.id;render()}
if(gh){const{t,el,mv}=gh;gh=null;el.remove();const r=cv.getBoundingClientRect(),inside=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;
if(t=='nic'){const n=mv&&document.elementFromPoint(e.clientX,e.clientY)?.closest('.node'),d=n&&get(+n.dataset.id);
if(d&&d.t=='pc'){d.nic=true;sel=d.id;log(`رُكّبت بطاقة الواي فاي في ${d.name}`,'ok')}else toast('أفلت البطاقة فوق حاسوب مكتبي');render()}
else if(inside||!mv){const sp=inside&&mv?null:(window.nlSpot?nlSpot():null),x=inside&&mv?e.clientX-r.left:sp?sp.x:cv.clientWidth/2+(Math.random()-.5)*240,y=inside&&mv?e.clientY-r.top:sp?sp.y:cv.clientHeight/2+(Math.random()-.5)*160;
const d=mk(t,clamp(x,48,cv.clientWidth-48),clamp(y,40,cv.clientHeight-40));sel=d.id;log(`تمت إضافة ${d.name}`);log(' '+INFO[t]);render()}}});
addEventListener('keydown',e=>{if(e.key=='Delete'&&sel&&!/INPUT/.test(document.activeElement.tagName))rm()});
addEventListener('resize',()=>{D.forEach(d=>{d.x=clamp(d.x,48,cv.clientWidth-48);d.y=clamp(d.y,40,cv.clientHeight-40)});render()});
try{const z=JSON.parse(localStorage.getItem('nl3'));if(z){lv=Math.min(+z.lv||0,MIS.length-1);done=z.done||[];lessonSeen=z.lessonSeen||[];free=!!z.free}}catch(e){}let ok1=0;try{ok1=!!localStorage.getItem('nl3')}catch(e){}if(!free&&MIS[lv].init)MIS[lv].init();log('مرحباً بك في NetLab.');render();if(!ok1)openCp();

/* Reliable pointer-driven movement for the outer simulated PC window. */
(function () {
  const frame = document.getElementById('dk');
  if (!frame) return;

  let drag = null;

  function beginDrag(ev) {
    if (window.matchMedia('(max-width:860px), (max-height:520px) and (pointer:coarse)').matches) return;
    const bar = ev.target.closest('#dk .os-windowbar');
    if (!bar || !frame.contains(bar)) return;
    if (ev.target.closest('#dk .os-windowcontrols, #dk button, #dk input')) return;
    if (frame.classList.contains('dk-maximized') || ev.button !== 0) return;

    const rect = frame.getBoundingClientRect();
    drag = {
      pointerId: ev.pointerId,
      startX: ev.clientX,
      startY: ev.clientY,
      left: rect.left,
      top: rect.top
    };

    // Inline !important is required because the legacy centering rules also
    // use !important and otherwise win over ordinary inline positioning.
    frame.classList.add('dk-user-positioned');
    frame.style.setProperty('position', 'fixed', 'important');
    frame.style.setProperty('right', 'auto', 'important');
    frame.style.setProperty('bottom', 'auto', 'important');
    frame.style.setProperty('left', rect.left + 'px', 'important');
    frame.style.setProperty('top', rect.top + 'px', 'important');
    frame.style.setProperty('transform', 'none', 'important');

    ev.preventDefault();
    try { bar.setPointerCapture(ev.pointerId); } catch (_) {}
  }

  function moveDrag(ev) {
    if (!drag || ev.pointerId !== drag.pointerId) return;
    const maxLeft = Math.max(0, window.innerWidth - frame.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - 42);
    const left = Math.min(maxLeft, Math.max(0, drag.left + ev.clientX - drag.startX));
    const top = Math.min(maxTop, Math.max(0, drag.top + ev.clientY - drag.startY));
    frame.style.setProperty('left', left + 'px', 'important');
    frame.style.setProperty('top', top + 'px', 'important');
  }

  function endDrag(ev) {
    if (!drag || (ev && ev.pointerId !== drag.pointerId)) return;
    drag = null;
  }

  // Capture delegation survives the desktop contents being rebuilt via innerHTML.
  document.addEventListener('pointerdown', beginDrag, true);
  document.addEventListener('pointermove', moveDrag, true);
  document.addEventListener('pointerup', endDrag, true);
  document.addEventListener('pointercancel', endDrag, true);
  window.addEventListener('blur', endDrag);
})();

/* NetLab mobile layer: behaviour. Wrapped in a function so it cannot clash with the main script's globals. */
(function () {
  'use strict';
  const q = s => document.querySelector(s);
  const app = q('#app'), header = q('#app > header'), main = q('#app > main');
  const pal = q('#pal'), log = q('#log'), cv = q('#cv'), ln = q('#ln'), root = document.documentElement;
  if (!app || !header || !main || !pal || !log || !cv || !ln) return;

  const COMPACT = matchMedia('(max-width:860px), (max-height:520px) and (pointer:coarse)');
  const COARSE = matchMedia('(pointer:coarse)');
  const onChange = (mq, fn) => mq.addEventListener ? mq.addEventListener('change', fn) : mq.addListener(fn);

  /* ---------- header: compact bar + menu ---------- */
  const tools = q('#app > header .tools'), bMd = q('#bMd');
  const bar = document.createElement('div');
  bar.id = 'mobbar';
  bar.innerHTML =
    '<button id="bMobChal" type="button" class="pri"></button>' +
    '<button id="bMenu" type="button" aria-label="القائمة" aria-haspopup="true" aria-expanded="false">' +
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>';
  header.appendChild(bar);
  const chip = q('#bMobChal'), menuBtn = q('#bMenu');

  const inChallenge = () => typeof free !== 'undefined' && !free;
  const syncChal = () => { chip.textContent = inChallenge() ? 'المهمة' : ((bMd && bMd.textContent.trim()) || 'التحديات'); };
  if (bMd) {
    new MutationObserver(syncChal).observe(bMd, { childList: true, characterData: true, subtree: true });
    chip.onclick = () => {
      // in a challenge the chip shows / hides the task card without touching the canvas
      if (inChallenge() && typeof ms === 'function') { challengePanelOpen = !challengePanelOpen; ms(); }
      else bMd.click();
    };
  }
  syncChal();

  const setMenu = open => {
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  menuBtn.onclick = e => { e.stopPropagation(); setMenu(!header.classList.contains('menu-open')); };
  if (tools) {
    tools.addEventListener('click', e => { if (e.target.closest('button')) setMenu(false); });
    // lesson highlights on buttons hidden inside the menu: pulse the menu button instead
    new MutationObserver(() => {
      menuBtn.classList.toggle('hl', !!tools.querySelector('.hl'));
      chip.classList.toggle('hl', !!(bMd && bMd.classList.contains('hl')));
    }).observe(tools, { subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  document.addEventListener('pointerdown', e => {
    if (header.classList.contains('menu-open') && !e.target.closest('.tools, #bMenu')) setMenu(false);
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- dock: devices / cables tabs ---------- */
  const dock = document.createElement('div');
  dock.id = 'dock';
  const tabs = document.createElement('div');
  tabs.id = 'palTabs';
  tabs.setAttribute('role', 'tablist');
  tabs.innerHTML =
    '<button type="button" role="tab" data-tab="dev" aria-selected="true">الأجهزة</button>' +
    '<button type="button" role="tab" data-tab="cab" aria-selected="false">الكبلات</button>';
  dock.appendChild(tabs);

  let tab = 'dev';
  function setTab(t) {
    tab = t;
    pal.dataset.tab = t;
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t ? 'true' : 'false'));
    pal.scrollLeft = 0; pal.scrollTop = 0;
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTab(b.dataset.tab); });

  // A lesson step that highlights a palette item: switch tab and scroll it into view.
  let lastHl = null;
  new MutationObserver(() => {
    const el = pal.querySelector('.pi.hl');
    if (el && el !== lastHl && COMPACT.matches) {
      setTab(el.dataset.cab ? 'cab' : 'dev');
      el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
    lastHl = el;
  }).observe(pal, { subtree: true, attributes: true, attributeFilter: ['class'] });

  function resetPcWindow() {
    // clear any position the desktop drag script left behind; compact layout is full screen
    const dk = q('#dk');
    if (dk) { dk.removeAttribute('style'); dk.classList.remove('dk-user-positioned'); }
  }

  function place() {
    if (COMPACT.matches) {
      if (pal.parentNode !== dock) dock.appendChild(pal);
      if (dock.parentNode !== app) app.insertBefore(dock, log);
      pal.dataset.tab = tab;
      resetPcWindow();
    } else {
      if (pal.parentNode !== main) main.insertBefore(pal, main.firstChild);
      if (dock.parentNode) dock.remove();
      delete pal.dataset.tab;
      setMenu(false);
      logSheet.hidden = true;
    }
  }

  /* ---------- status line -> history sheet ---------- */
  const logSheet = document.createElement('div');
  logSheet.id = 'logSheet';
  logSheet.hidden = true;
  logSheet.innerHTML = '<div class="lsh"><b>سجل الأحداث</b><button type="button" aria-label="إغلاق">✕</button></div><div class="lsb"></div>';
  document.body.appendChild(logSheet);
  const lsb = logSheet.querySelector('.lsb');
  const syncLog = () => { lsb.innerHTML = log.innerHTML; lsb.scrollTop = 1e9; };
  log.addEventListener('click', () => { if (!COMPACT.matches) return; logSheet.hidden = false; syncLog(); });
  new MutationObserver(() => { if (!logSheet.hidden) syncLog(); }).observe(log, { childList: true });
  logSheet.querySelector('button').onclick = () => { logSheet.hidden = true; };

  place();
  onChange(COMPACT, place);

  /* ---------- canvas taps close floating panels (compact only) ---------- */
  cv.addEventListener('pointerdown', e => {
    if (!COMPACT.matches) return;
    logSheet.hidden = true;
    if (e.target.closest('.node, #mb, #hint button, #cutChip')) return;
    const info = q('#info');
    if (info && !info.hidden) info.hidden = true;
  }, true);

  // tapping the dimmed area behind the glossary / challenge picker closes it
  document.addEventListener('click', e => {
    if (!COMPACT.matches || e.target !== document.body) return;
    const g = q('#glossary'), c = q('#cp');
    if (g && !g.hidden) g.hidden = true;
    if (c && !c.hidden && typeof cpClose === 'function') cpClose();
  });

  /* ---------- cables: tap once to select, then confirm, instead of cutting on first touch ---------- */
  let cut = null, cutTimer = 0;
  function hideCut() { clearTimeout(cutTimer); if (cut) { cut.remove(); cut = null; } }
  ln.addEventListener('click', e => {
    if (!COARSE.matches) return;
    const hit = e.target.closest && e.target.closest('.hit');
    if (!hit) return;
    const m = /rmL\('([^']*)'\)/.exec(hit.getAttribute('onclick') || '');
    if (!m) return;                       // other kinds of hit areas keep their own behaviour
    e.stopImmediatePropagation();
    e.preventDefault();
    hideCut();
    const id = m[1], shown = hit.previousElementSibling;
    if (shown) { shown.style.stroke = '#ef4444'; shown.style.strokeWidth = '6'; }
    const r = cv.getBoundingClientRect();
    cut = document.createElement('div');
    cut.id = 'cutChip';
    cut.innerHTML = '<button type="button" class="danger">فصل الكبل</button><button type="button" aria-label="إلغاء">✕</button>';
    cut.style.left = Math.min(Math.max(e.clientX - r.left, 90), Math.max(90, r.width - 90)) + 'px';
    cut.style.top = Math.max(e.clientY - r.top - 62, 8) + 'px';
    cut.firstChild.onclick = ev => { ev.stopPropagation(); hideCut(); if (typeof rmL === 'function') rmL(id); };
    cut.lastChild.onclick = ev => { ev.stopPropagation(); hideCut(); if (typeof render === 'function') render(); };
    cv.appendChild(cut);
    cutTimer = setTimeout(() => { hideCut(); if (typeof render === 'function') render(); }, 5000);
  }, true);
  cv.addEventListener('pointerdown', e => { if (cut && !e.target.closest('#cutChip')) hideCut(); }, true);

  /* ---------- a scroll gesture on the palette cancels a pending drag-from-palette ---------- */
  addEventListener('pointercancel', () => {
    if (typeof gh !== 'undefined' && gh) { gh.el.remove(); gh = null; }
    if (typeof dr !== 'undefined' && dr) { dr = null; }
  });

  /* ---------- where a tapped palette item lands: first free spot, centre outwards ---------- */
  window.nlVisH = function () {
    let h = cv.clientHeight;
    if (!COMPACT.matches) return h;
    const top = cv.getBoundingClientRect().top;
    for (const s of ['#info', '#challengePanel']) {
      const el = q(s);
      if (el && !el.hidden) h = Math.min(h, el.getBoundingClientRect().top - top - 8);
    }
    return Math.max(220, Math.round(h));
  };
  window.nlSpot = function () {
    const W = cv.clientWidth, H = nlVisH();
    const pts = (typeof D !== 'undefined' && Array.isArray(D) ? D : []).filter(d => !d.hidden);
    const cols = Math.max(1, Math.floor((W - 96) / 108) + 1), rows = Math.max(1, Math.floor((H - 80) / 96) + 1);
    const cand = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = cols > 1 ? 48 + c * ((W - 96) / (cols - 1)) : W / 2;
      const y = rows > 1 ? 40 + r * ((H - 80) / (rows - 1)) : H / 2;
      cand.push({ x, y, k: Math.hypot(x - W / 2, y - H / 2) });
    }
    cand.sort((a, b) => a.k - b.k);
    for (const p of cand) if (pts.every(d => Math.hypot(d.x - p.x, d.y - p.y) >= 92)) return { x: Math.round(p.x), y: Math.round(p.y) };
    return { x: W / 2 + (Math.random() - .5) * 160, y: H / 2 + (Math.random() - .5) * 120 };
  };

  /* ---------- on-screen keyboard: keep sheets and the PC window inside the visible area ---------- */
  const vv = window.visualViewport;
  function viewportVars() {
    const zoomed = vv && vv.scale > 1.05;
    const h = vv && !zoomed ? vv.height : innerHeight;
    const t = vv && !zoomed ? vv.offsetTop : 0;
    root.style.setProperty('--kb', Math.max(0, Math.round(innerHeight - h - t)) + 'px');
    root.style.setProperty('--vvh', Math.round(h) + 'px');
    root.style.setProperty('--vvt', Math.round(t) + 'px');
  }
  if (vv) { vv.addEventListener('resize', viewportVars); vv.addEventListener('scroll', viewportVars); }
  addEventListener('resize', viewportVars);
  viewportVars();

  // toasts sit just above the canvas bottom edge, clear of the dock
  function toastOffset() {
    const chrome = Math.round(innerHeight - cv.getBoundingClientRect().bottom);
    root.style.setProperty('--toast-b', (chrome + 12) + 'px');
    root.style.setProperty('--chrome-b', (chrome + 8) + 'px');
  }
  if ('ResizeObserver' in window) new ResizeObserver(toastOffset).observe(cv);
  addEventListener('resize', toastOffset);
  toastOffset();
})();
