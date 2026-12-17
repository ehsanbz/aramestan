const $=id=>document.getElementById(id), svg=d3.select('#map')
let fa=navigator.language.startsWith('fa'), active=-1, subset=null, results=[], w,h,projection
const t=s=>s.split('|')[+fa]||s.split('|')[0], num=n=>n.toLocaleString(fa?'fa':'en',{useGrouping:false})
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u200c’' .-]/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک')
let cityKey=new URLSearchParams(location.search).get('city')||''
if(!Object.hasOwn(cities,cityKey))cityKey=''
function cityOptions(){
 const el=$('city')
 const label=t('All burial cities|همهٔ شهرهای محل دفن')
 el.replaceChildren(new Option(label,''))
 el.setAttribute('aria-label',label)
 const keys=Object.keys(cities).sort((a,b)=>t(cities[a][2]).localeCompare(t(cities[b][2]),fa?'fa':'en'))
 for(const key of keys){
  const count=people.filter(p=>p[4]===key).length
  el.add(new Option(t(cities[key][2])+' · '+t(cities[key][3])+' ('+num(count)+')',key))
 }
 el.value=cityKey
}
function changeCity(key){
 cityKey=key
 $('city').value=key
 const url=new URL(location.href)
 if(key)url.searchParams.set('city',key)
 else url.searchParams.delete('city')
 if(location.protocol!=='file:')history.replaceState(null,'',url)
 reset()
 if(key)focusCity([key],4)
}
$('city').onchange=()=>changeCity($('city').value)
function language(){
 cityOptions()
 document.documentElement.lang=fa?'fa':'en'
 document.documentElement.dir=fa?'rtl':'ltr'
 for(const [id,s] of Object.entries({brand:'Aramestan|آرامستان',about:'About|درباره',lang:'فارسی|English',range:'Memorial atlas  /  1726–2026|اطلس یادبود  /  ۱۷۲۶ تا ۲۰۲۶ میلادی',title:'Far from Iran|دور از ایران',description:'Explore the resting places of notable Iranians who died and were buried abroad.|آرامگاه ایرانیان سرشناسی را بیابید که بیرون از ایران درگذشتند و به خاک سپرده شدند.',clear:'Reset|بازنشانی'})) $(id).textContent=t(s)
 $('q').placeholder=t('Search names, deaths or burials|جست‌وجوی نام، محل درگذشت یا دفن')
 $('q').setAttribute('aria-label',$('q').placeholder)
 for(const [id,items] of [['field',['All fields|همهٔ حوزه‌ها',...fields]],['period',['All centuries|همهٔ سده‌ها','18th century|سدهٔ ۱۸','19th century|سدهٔ ۱۹','20th century|سدهٔ ۲۰','21st century|سدهٔ ۲۱']]]){
 const el=$(id),old=el.selectedIndex
 el.innerHTML=items.map(s=>'<option>'+t(s)+'</option>').join('')
 el.selectedIndex=Math.max(old,0)
 el.setAttribute('aria-label',t(items[0]))
 }
 $('legend').innerHTML='<i>●</i>'+t('Burial cities · Numbers show people|شهرهای محل دفن · تعداد افراد')
 for(const [id,s] of Object.entries({plus:'Zoom in|بزرگ‌نمایی',minus:'Zoom out|کوچک‌نمایی',home:'Reset map|نمای آغازین',map:'Burial cities|شهرهای محل دفن'})) $(id).setAttribute('aria-label',t(s))
 $('info').innerHTML='<h2>'+t('About Aramestan|دربارهٔ آرامستان')+'</h2><p>'+t('This selection covers 1726–2026 using present-day borders and Gregorian dates. Each person died outside Iran and was buried abroad. Burial includes interred ashes. The collection is incomplete.|این گزیده بازهٔ ۱۷۲۶ تا ۲۰۲۶ میلادی را بر اساس مرزهای امروزی پوشش می‌دهد. هر فرد بیرون از ایران درگذشته و در خارج از ایران به خاک سپرده شده است. دفن خاکستر نیز در این مجموعه آمده است. فهرست کامل نیست.')+'</p><p>'+t('Markers show cities, not individual graves. Select a number to see the people in that area. Open a name for sources. Suggest corrections via GitHub.|نشان‌ها محل شهر را نشان می‌دهند، نه محل دقیق مزار. برای دیدن افراد یک ناحیه روی عدد بزنید و برای دیدن منابع نام فرد را باز کنید. اصلاحات را در گیت‌هاب پیشنهاد دهید.')+'</p><p>Natural Earth · D3 · Vazirmatn</p>'
 render()
}
function burialMap(key,site,grave){
 const city=cities[key]
 const en=value=>value.split('|')[0]
 const places={
  'Near the tomb of Imam Husayn':['Imam Hussein Shrine','Shrine only|فقط حرم'],
  'Iranian cemetery in Çekirge':['Çekirge','District only|فقط محله'],
  'Şehitlik Cemetery, Neukölln':['Türkischer Friedhof am Columbiadamm, Şehitlik'],
  'Père Lachaise Cemetery, ashes interred':['Père Lachaise Cemetery'],
  'Cimetière du Petit-Saconnex, section 22':['Cimetière du Petit-Saconnex']
 }
 const [place,caption]=places[en(site)]||[en(site)]
 const labels={
  grave:'Grave pin|نشان مزار',
  adjacent:'Bakhtiar’s grave|مزار بختیار',
  reported:'Unconfirmed pin|نشان تأییدنشده',
  shrine:'Shrine building|ساختمان آرامگاه',
  tomb:'Mausoleum|ساختمان مقبره'
 }
 const {pin,kind='grave',note}=grave
 const label=pin?labels[kind]:(caption||'Cemetery only|فقط گورستان')
 const query=pin?pin.join(','):[place,en(city[2]),en(city[3])].filter(Boolean).join(', ')
 const detail=note?'<div class="location-note">'+t(note)+'</div>':''
 const precision=!pin||kind==='adjacent'?'<div class="location-note">'+t('Individual grave pin unverified.|نشان دقیق این مزار تأیید نشده است.')+'</div>':''
 const coords=pin?'<bdi class="coords" dir="ltr">'+pin.join(', ')+'</bdi>':''
 const url='https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(query)
 return detail+precision+'<a class="maps" data-location="'+(pin?kind:'area')+'" target="_blank" rel="noopener noreferrer" href="'+url+'"><svg width="17" height="19" viewBox="0 0 20 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 22S2 14 2 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="10" cy="9" r="3"/></svg>'+t(label)+' · '+t('Google Maps|گوگل مپس')+' ↗</a>'+coords
}

function sources(links){
 return links.map(s=>{
 const url=s.startsWith('https:')?s:'https://www.iranicaonline.org/articles/'+s+'/'
 return '<a target="_blank" rel="noopener" href="'+url+'">'+(url.includes('iranicaonline')?'Encyclopaedia Iranica':new URL(url).hostname)+' ↗</a>'
 }).join(' · ')
}
function render(){
 const f=$('field').selectedIndex,c=$('period').selectedIndex,query=norm($('q').value)
 results=people.filter(p=>(!cityKey||cityKey===p[4])&&(!f||p[2]===f-1)&&(!c||Math.ceil(p[1]/100)===17+c)&&norm([p[0],p[1],p[3],p[5],p[6],fields[p[2]],...cities[p[4]].slice(2)].join(' ')).includes(query))
 const rows=results.filter(p=>!subset||subset.includes(p[4]))
 $('count').textContent=num(rows.length)+t(rows.length===1?' person · | نفر · ':' people · | نفر · ')+num(new Set(rows.map(p=>p[4])).size)+t(new Set(rows.map(p=>p[4])).size===1?' city| شهر':' cities| شهر')
 $('clear').hidden=!(cityKey||subset||query||f||c||active>=0)
 $('list').innerHTML=rows.map(p=>{
 const [name,year,,role,key,death,site,...links]=p,city=cities[key],i=people.indexOf(p),open=i===active,grave=graves[name.split('|')[0]]||{}
 return '<article class="'+(open?'open':'')+'"><button data-i="'+i+'" aria-expanded="'+open+'"><div class="row"><div class="name">'+t(name)+'</div><em>'+(open?'−':'+')+'</em></div><span>'+t(city[2])+', '+t(city[3])+' · '+(year===1791?'≈ ':'')+num(year)+'</span></button>'+(open?'<strong>'+name.split('|')[+!fa]+'</strong><p>'+t(role)+'<br>'+t('Died in |درگذشت در ')+t(death)+'<br>'+t('Buried in |محل دفن در ')+t(city[2])+(site?' · '+t(site):'')+'</p>'+burialMap(key,site,grave)+'<p>'+sources(grave.ref?[...links,grave.ref]:links)+'</p>':'')+'</article>'
 }).join('')||'<p>'+t('No matches. Try another name or reset the filters.|نتیجه‌ای یافت نشد. نام دیگری بنویسید یا فیلترها را بازنشانی کنید.')+'</p>'
 pins()
}
const land=svg.append('g'), markers=svg.append('g')
const zoom=d3.zoom().scaleExtent([.6,64]).on('zoom',e=>{land.attr('transform',e.transform);pins()})
svg.call(zoom)
function focusCity(keys,k){
 const coords=keys.map(key=>projection(cities[key]))
 const [x,y]=[0,1].map(j=>d3.mean(coords,p=>p[j]))
 svg.call(zoom.transform,d3.zoomIdentity.translate(w/2,h/2).scale(k).translate(-x,-y))
}
function pins(){
 if(!projection)return
 const z=d3.zoomTransform($('map')),groups=[]
 markers.selectAll('*').remove()
 for(const key of new Set(results.map(p=>p[4]))){
 const [x,y]=z.apply(projection(cities[key]))
 let g=groups.find(a=>Math.hypot(a.x-x,a.y-y)<44)
 if(!g){g={x,y,keys:[],n:0};groups.push(g)}
 g.keys.push(key);g.n+=results.filter(p=>p[4]===key).length
 }
 for(const g of groups){const pts=g.keys.map(key=>z.apply(projection(cities[key])));g.x=d3.mean(pts,p=>p[0]);g.y=d3.mean(pts,p=>p[1])} const labels=[]
 for(const {x,y,keys,n} of groups){
 const label=keys.map(k=>t(cities[k][2])).join(', ')
 const selected=active>=0?keys.includes(people[active][4]):(subset&&keys.some(k=>subset.includes(k)))
 function choose(){
 subset=keys;active=n===1?people.indexOf(results.find(p=>keys.includes(p[4]))):-1
 render();$('list').scrollTop=0
 focusCity(keys,keys.length===1?4:Math.min(64,z.k*3))
 }
 const g=markers.append('g').attr('transform','translate('+x+','+y+')').attr('class','pin').attr('role','button').attr('tabindex',0).attr('aria-label',label+' '+n).on('click',choose).on('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();choose()}})
 g.append('title').text(label)
 g.append('circle').attr('r',n>1?21:15).attr('fill','#ffc87b40')
 g.append('circle').attr('r',n>1?15:8).attr('fill',selected?'white':'#ffc779').attr('stroke','#885e35')
 if(n>1)g.append('text').attr('text-anchor','middle').attr('dy','0.35em').text(num(n))
 const name=keys.length>1?t(cities[keys[0]][2])+' +'+num(keys.length-1):label
 const width=name.length*4+4
 for(const dy of [-30,34]){
 if(y+dy<11||y+dy>h-12||x<0||x>w||groups.some(a=>Math.abs(a.x-x)<width+17&&Math.abs(a.y-y-dy)<25)||labels.some(a=>Math.abs(a.x-x)<width+a.width&&Math.abs(a.y-y-dy)<20))continue
 labels.push({x,y:y+dy,width})
 g.append('text').attr('class','label').attr('text-anchor','middle').attr('x',Math.max(width+5-x,Math.min(0,w-width-5-x))).attr('y',dy).attr('dy','.3em').text(name);break
 }
 }
}
function draw(){
 w=$('map').clientWidth;h=$('map').clientHeight
 projection=d3.geoMercator().center([-22,37]).scale(Math.min(w/3.95,h/1.95)).translate([w/2,h/2])
 const path=d3.geoPath(projection)
 land.selectAll('*').remove()
 land.append('path').attr('d',path(d3.geoGraticule().step([15,15])())).attr('fill','none').attr('stroke','#ffffff15').attr('stroke-width',.7)
 land.selectAll('path.country').data(topojson.feature(world,world.objects.countries).features).join('path').attr('class','country').attr('d',path).attr('fill',d=>d.id==='364'?'#9a8056':'#47706b').attr('stroke','#23494a').attr('stroke-width',.65).attr('vector-effect','non-scaling-stroke')
 svg.call(zoom.transform,d3.zoomIdentity)
}
$('list').onclick=e=>{
 const btn=e.target.closest('button');if(!btn)return
 const i=+btn.dataset.i
 active=active===i?-1:i;render()
 if(active>=0)focusCity([people[i][4]],4)
 else if(!subset)svg.call(zoom.transform,d3.zoomIdentity)
 const current=$('list').querySelector('[data-i="'+i+'"]')
 current.focus({preventScroll:true});current.parentNode.scrollIntoView({block:'nearest'})
}
function reset(){active=-1;subset=null;render();$('list').scrollTop=0;svg.call(zoom.transform,d3.zoomIdentity)}
$('q').oninput=$('field').onchange=$('period').onchange=reset
$('clear').onclick=()=>{$('q').value='';$('period').selectedIndex=$('field').selectedIndex=0;changeCity('')}
$('home').onclick=reset
$('plus').onclick=()=>svg.call(zoom.scaleBy,1.7)
$('minus').onclick=()=>svg.call(zoom.scaleBy,1/1.7)
$('lang').onclick=()=>{fa=!fa;language()}
$('about').onclick=()=>document.querySelector('dialog').showModal()
language();draw();if(cityKey)focusCity([cityKey],4);window.onresize=draw
