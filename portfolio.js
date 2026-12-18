const ar=document.documentElement.lang==='ar', t=(e,a)=>ar?a:e
const paths=[
'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0',
'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h5',
'M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0M8 15l-1 7 5-3 5 3-1-7M9 9l2 2 4-4',
'M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 11l3 3 5-6',
'M3 7h18v14H3zM8 7V3h8v4M3 12q9 4 18 0M12 13v3',
'M3 20V10h4v10zM10 20V4h4v16zM17 20V8h4v12z',
'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',
'M2 5h20v14H2zM2 5l10 8L22 5',
'M3 6h18M3 12h18M3 18h18',
'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',
'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4M14 21h1M21 14h.1',
'M5 12h14m-6-6 6 6-6 6',
'M20 12Q12 0 4 12q8 12 16 0M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
'M5 5l14 14M5 19 19 5']
const ic=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
const nameText=t('Sameh El-Hakim','م. سامح الحكيم'),title=jobs[0][0],cv='Sameh_ElHakim_ATS_CV',pdf=a=>cv+(a?'_AR':'')+'.pdf?v=20261218'
const keys=['top','about','resume','credentials','approvals','experience','expertise','downloads','contact','recruiter']
const labels=ar?['الرئيسية','نبذة عني','السيرة الذاتية','الشهادات والمؤهلات','اعتمادات المشاريع','الخبرات المهنية','المهارات القيادية','مركز التحميل','التواصل','عرض مسؤول التوظيف']:['Dashboard','Profile','Résumé','Certifications','NWC approvals','Experience','Leadership skills','Downloads','Contact','Recruiter view']
const link=(i,cls='',label=labels[i],icon=i)=>`<a class="${cls}" href="#${keys[i]}" title="${label}">${ic(icon)}<span>${label}</span></a>`
const download=(href,label)=>`<a class="btn" download href="${href}">${ic(7)}${label}</a>`,dl=download(pdf(ar),t('Download CV','تحميل السيرة'))
const outside=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`
const app=document.body
app.innerHTML=`<div id="shade"></div><aside><div class="brand">${ic(4)}<b dir="ltr">SEH <small> / HSE</small></b></div><nav>${keys.slice(0,9).map((x,i)=>([0,3,7].includes(i)?'<small>'+({0:t('OVERVIEW','نظرة عامة'),3:t('PORTFOLIO','الملف المهني'),7:t('RESOURCES','روابط سريعة')})[i]+'</small>':'')+link(i)+(i===3?'<details><summary>'+t('Browse categories','أقسام الشهادات')+'</summary>'+groups.map(([g],j)=>'<a href="#credentials/'+j+'">'+g+'</a>').join('')+'</details>':'')).join('')}</nav>${link(9,'review',labels[9],13)}</aside>
<header><button id="menu" aria-label="${t('Menu','القائمة')}">${ic(9)}</button><strong id="crumb"></strong><button id="qr" aria-label="QR">${ic(11)}</button><button id="theme" aria-label="${t('Theme','المظهر')}">${ic(10)}</button><a id="lang">${t('العربية','English')}</a>${dl}</header>
<main></main><footer>${[0,2,3,4,8].map(i=>link(i,'',i===3?t('Certificates','الشهادات'):i===4?t('Approvals','الاعتمادات'):labels[i])).join('')}</footer>
<dialog><div class="bar"><strong></strong><button aria-label="${t('Close','إغلاق')}">${ic(14)}</button></div><article></article></dialog>`
const $=s=>document.querySelector(s), main=$('main'),dialog=$('dialog')
const closeNav=()=>app.classList.remove('open')
$('#menu').onclick=()=>app.classList.toggle(innerWidth<=900?'open':'mini')
$('#shade').onclick=closeNav
document.onkeydown=e=>{if(e.key==='Escape')closeNav()}
$('aside').onclick=e=>{if(e.target.closest('a'))closeNav()}
try{app.classList.toggle('night',localStorage.theme==='dark')}catch{}
$('#theme').onclick=()=>{app.classList.toggle('night');try{localStorage.theme=app.classList.contains('night')?'dark':'light'}catch{}}
function show(title,html){$('dialog strong').textContent=title;$('article').innerHTML=html;dialog.showModal()}
$('dialog button').onclick=()=>dialog.close()
$('#qr').onclick=()=>show(nameText,'<img src="share.svg" alt="QR">'+outside('./','samehelhakim.github.io/sameh-hse-profile'))
const roles=t('Leading site safety teams on water and wastewater infrastructure projects in Saudi Arabia. I coordinate risk reviews, work permits, inspections and corrective actions with project managers and consultants.','أقود فرق السلامة في مشاريع شبكات المياه والصرف الصحي بالسعودية، وأنسّق مع مديري المشاريع والاستشاريين لتقييم المخاطر وإدارة تصاريح العمل والتفتيش ومتابعة الإجراءات التصحيحية.')
const hero=`<section class="hero"><img src="profile.png" alt="${nameText}"><div><small>●　${t('RIYADH  /  SAUDI ARABIA','الرياض  /  المملكة العربية السعودية')}</small><h1>${nameText}</h1><h2>${title}</h2><p>${jobs[0][1]}</p><div class="actions">${dl}${link(9,'ghost',labels[9],13)}</div></div></section>`
const metrics=[['10+',t('Years since graduation','سنوات منذ التخرّج'),5],['34',t('Credentials','وثيقة وشهادة'),3],['3',t('NWC approvals','اعتمادات المياه'),4],['3',t('ISO standards','مواصفات ISO'),'3/1'],['2',t('NWC sectors','قطاعان بالمياه'),4],['4',t('Employers','شركات'),5]]
const stats='<div class="metrics">'+metrics.map(([n,l,k])=>`<a href="#${k==='3/1'?'credentials/1':keys[k]}">${ic(k==='3/1'?6:k)}<b dir="ltr">${n}</b><span>${l}</span></a>`).join('')+'</div>'
const head=i=>`<div class="bar"><h2>${labels[i]}</h2><a href="#${keys[i]}" aria-label="${labels[i]}">${ic(12)}</a></div>`
const issuers=['','PMI','PMI','NEBOSH','IOSH','Intertek','Intertek','Intertek','NFPA','Saudi Council of Engineers','Saudi Council of Engineers',...Array(7).fill('PMI'),'NASP',...Array(8).fill('OSHAcademy'),'Saudi Red Crescent','Saudi Red Crescent','Easy PM','Easy PM','Cairo University','Cairo University','Benha University','Higher Institute of Engineering and Technology']
const years='0 2026 2026 2026 2025 2025 2026 2026 2026 2025 2026 2026 2026 2026 2026 2026 2026 2026 - 2021 2021 2025 2025 2025 2025 2025 2025 2026 - 2026 2025 - - 2020 2016'.split(' ')
function card(file,label,meta,icon=3){
return `<div class="doc"><small>${ic(icon)}<bdi>${meta}</bdi></small><strong>${outside(file,'<bdi>'+label+'</bdi>')}</strong><div class="tools"><button data-file="${file}">${ic(13)}${t('Preview','معاينة')}</button><a href="${file}" download>${ic(7)} PDF</a>${file==='certificates/08.pdf'?outside('https://www.credly.com/badges/2001a474-980e-416b-a2b6-139d8ce10b67/linked_in?t=tq70xr','Credly'):''}</div></div>`}
const cert=([n,l])=>card('certificates/'+n+'.pdf',l,issuers[+n]+(years[+n]==='-'?'':' · '+years[+n]))
const nwc=projects.map(([s,rows])=>rows.map(([f,l])=>card(f,l,s,4)).join('')).join('')
const featured=['03','01','02','06'].map(n=>groups.flatMap(g=>g[1]).find(row=>row[0]===n))
const panels=`<div class="panels"><section>${head(3)}${featured.map(cert).join('')}</section><section>${head(4)}${nwc}</section></div>`
const skills=ar?['قيادة فرق السلامة','إدارة المخاطر','التدقيق والامتثال','التدريب والاستجابة للطوارئ']:['Safety leadership','Risk management','Audit & compliance','Training & emergency response']
const evidence=ar?['توزيع مهام التفتيش على فريق من أربعة أفراد ومتابعة الأداء مع إدارة المشروع.','مراجعة تحليلات مخاطر العمل وتصاريح الحفريات والأماكن المحصورة وخطط التحويلات المرورية.','متابعة مؤشرات الأداء وتوثيق الملاحظات والتحقق من تنفيذ الإجراءات التصحيحية.','تنظيم تدريبات ميدانية متعددة اللغات وتمارين إخلاء وتقييم استجابة فرق الموقع.']:['Direct a four-person safety team and review inspection priorities with project management.','Review job safety analyses, excavation and confined space permits, and traffic management plans.','Track performance indicators, document findings and verify corrective actions during site inspections.','Coordinate multilingual toolbox talks and evacuation drills, then review the team’s response.']
const leadership='<div class="grid">'+skills.map((s,j)=>'<section>'+ic(6)+'<h2>'+s+'</h2><p>'+evidence[j]+'</p></section>').join('')+'</div>'
const timeline='<section>'+head(5)+jobs.map(([r,c,d],i)=>`<details class="job" ${i?'':'open'}><summary><bdi dir="ltr">${d}</bdi>　<bdi>${r}</bdi></summary><p>${c}</p>${i?'':'<p>'+roles+'</p>'}</details>`).join('')+'</section>'
const contact='<section>'+head(8)+'<div class="actions">'+[['https://www.linkedin.com/in/sameh-el-hakim/','LinkedIn'],['mailto:engsamehabdo208@gmail.com','engsamehabdo208@gmail.com'],['https://wa.me/966501600284','WhatsApp · KSA'],['https://wa.me/201116816911','WhatsApp · Egypt']].map(a=>outside(...a)).join('')+'</div></section>'
const downloads='<section><div class="actions">'+download(pdf(false),'CV · English')+download(pdf(true),'السيرة · العربية')+download('Sameh_ElHakim_Certificates.pdf?v=37',t('All credentials & approvals','كل الشهادات والاعتمادات'))+'</div></section>'
function render(){
let [key,cat]=location.hash.slice(1).split('/'),i=Math.max(0,keys.indexOf(key))
$('#crumb').textContent=labels[i];$('#lang').href=(ar?'index.html':'ar.html')+location.hash
document.querySelectorAll('nav a,footer a').forEach(a=>a.classList.toggle('active',a.hash==='#'+keys[i]||a.hash===location.hash))
$('nav details').open=i===3&&!app.classList.contains('mini')
main.innerHTML=[hero+stats+panels,hero+'<section><p>'+roles+'</p></section>'+timeline+contact,downloads+timeline+leadership, '', '<div class="grid">'+nwc+'</div>',timeline,leadership,downloads+panels,contact,hero+'<section><p>'+roles+'</p></section>'+contact+leadership+panels][i]
if(i===3){
main.innerHTML='<section><input type="search" placeholder="'+t('Search by certificate or issuer','ابحث باسم الشهادة أو الجهة')+'"><div class="filters">'+[t('All','الكل'),...groups.map(g=>g[0])].map((l,j)=>'<a class="'+(j===(groups[cat]?+cat+1:0)?'active':'')+'" href="#credentials'+(j?'/'+(j-1):'')+'">'+l+'</a>').join('')+'</div></section><div class="grid"></div>'
const update=()=>{$('.grid').innerHTML=groups.flatMap((g,j)=>groups[cat]&&j!==+cat?[]:g[1]).filter(([n,l])=>(l+' '+issuers[+n]).toLowerCase().includes($('input').value.trim().toLowerCase())).map(cert).join('')||t('No matches','لا توجد نتائج')}
$('input').oninput=update;update()
}
window.scrollTo(0,0)
}
main.onclick=e=>{const b=e.target.closest('[data-file]');if(!b)return;const f=b.dataset.file;show('PDF',outside(f,t('Open full page','فتح في صفحة مستقلة'))+'<iframe title="PDF" src="'+f+'"></iframe>')}
window.onhashchange=render;render()
