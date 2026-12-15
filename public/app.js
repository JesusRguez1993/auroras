{
const $=id=>document.getElementById(id), R=Math.PI/180;
const EN=document.documentElement.lang==='en',tx=(es,en)=>EN?en:es,LOC=EN?'en-GB':'es-ES';
const CFG=document.body.dataset;
const SW='https://services.swpc.noaa.gov/';
const API='/api/';
let ptLabel=null,space=null, pt=null, wx=null, grid=null, selH=0, map, layer, mk;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const pct=x=>Math.round(x*100)+' %';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const msg=t=>$('msg').textContent=t;

// ---------- parseo de Google Maps ----------
function parsePoint(s){
  s=decodeURIComponent(s.trim());
  let m=s.match(/!3d(-?\d+\.?\d*)!4d(-?\d+\.?\d*)/)||s.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/)||
        s.match(/[?&](?:q|query|ll|center|destination)=(-?\d+\.?\d*),\s*(-?\d+\.?\d*)/)||
        s.match(/^\s*(-?\d+\.?\d*)\s*[,; ]\s*(-?\d+\.?\d*)\s*$/);
  if(m){const la=+m[1],lo=+m[2];if(Math.abs(la)<=90&&Math.abs(lo)<=180)return{lat:la,lon:lo};}
  m=s.match(/(\d+)°\s*(\d+)'\s*([\d.]+)"?\s*([NS])\W+(\d+)°\s*(\d+)'\s*([\d.]+)"?\s*([EWO])/i);
  if(m){const d=(a,b,c,h)=>(+a+b/60+c/3600)*(/[SWO]/i.test(h)?-1:1);return{lat:d(m[1],m[2],m[3],m[4]),lon:d(m[5],m[6],m[7],m[8])};}
  return null;
}
async function geocode(name){const g=await getJ(API+'geocode?q='+encodeURIComponent(name)+'&lang='+(EN?'en':'es'));return g.found?g:null;}

// ---------- astronomía ----------
function sunEl(t,lat,lon){
  const d=t/864e5+2440587.5-2451545,g=(357.529+.98560028*d)*R,q=280.459+.98564736*d;
  const L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-3.6e-7*d)*R;
  const ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),dec=Math.asin(Math.sin(e)*Math.sin(L));
  const gmst=((18.697374558+24.06570982441908*d)%24+24)%24,ha=(gmst*15+lon)*R-ra;
  return Math.asin(Math.sin(lat*R)*Math.sin(dec)+Math.cos(lat*R)*Math.cos(dec)*Math.cos(ha))/R;
}
const dark=el=>el>-6?0:el<-12?1:(-6-el)/6;
function moonIllum(t){const p=(((t-Date.UTC(2000,0,6,18,14))/864e5/29.530588853)%1+1)%1;return(1-Math.cos(2*Math.PI*p))/2;}
function magLat(lat,lon){const pl=80.8*R,pn=-72.7*R;return Math.asin(Math.sin(lat*R)*Math.sin(pl)+Math.cos(lat*R)*Math.cos(pl)*Math.cos(lon*R-pn))/R;}

// ---------- NOAA ----------
const rows=j=>Array.isArray(j)&&Array.isArray(j[0])?j.slice(1).map(r=>Object.fromEntries(j[0].map((k,i)=>[k,r[i]]))):j;
const tt=s=>{s=String(s).replace(' ','T');return Date.parse(/Z|[+-]\d\d:?\d\d$/.test(s)?s:s+'Z');};
async function getJ(u){const r=await fetch(u,{cache:'no-store'});if(!r.ok){let why='';try{const e=await r.json();why=e.error||e.reason||'';}catch(e){}const er=new Error('HTTP '+r.status+(why?': '+why:''));er.status=r.status;throw er;}return r.json();}
async function loadSpace(){
  // el servidor junta NOAA y GFZ y lo guarda unos minutos para todo el mundo
  const j=await getJ(API+'space');
  if(j.ov){const g=new Float32Array(360*181);for(const [lo,la,v] of j.ov)g[((lo%360+360)%360)*181+(la+90)]=v;j.ov=g;}
  return j;
}
function kpNowRT(){const a=[space&&space.kp1m,space&&space.hp30].filter(x=>x!=null&&isFinite(x));return a.length?a.reduce((x,y)=>x+y)/a.length:null;}
function kpAt(t){
  if(Math.abs(t-Date.now())<75*6e4){const rt=kpNowRT();if(rt!=null)return rt;}
  if(!space||!space.kp||!space.kp.length)return null;
  let k=null;for(const r of space.kp){if(r.t<=t)k=r;else break;}
  return k?k.kp:space.kp[0].kp;
}
function ovEff(lat,lon){
  if(!space||!space.ov)return null;
  let best=0;const lo0=(lon%360+360)%360;
  for(let dl=-9;dl<=9;dl++){const la=Math.round(lat)+dl;if(la<-90||la>90)continue;
    const span=Math.min(180,Math.ceil(9/Math.max(.15,Math.cos(la*R))));
    for(let dn=-span;dn<=span;dn++){
      const lo=((Math.round(lo0)+dn)%360+360)%360,v=space.ov[lo*181+la+90];if(!v)continue;
      const x=Math.cos(((la+lat)/2)*R)*dn*111,y=(la-lat)*111,d=Math.hypot(x,y);
      if(d<1000)best=Math.max(best,v*Math.exp(-d/380));}}
  return best;
}
function pAurora(lat,lon,t,hoursAhead){
  const ml=Math.abs(magLat(lat,lon)),kp=kpAt(t);
  let pk=null;
  if(kp!=null){
    const horizon=66-2*kp-4,sig=1/(1+Math.exp(-(ml-horizon)/1.3));
    let inten=1-Math.exp(-(kp+.3)/4);
    if(hoursAhead<=3&&space.bz!=null)inten*=clamp(1-space.bz/12,.75,1.4);
    pk=clamp(sig*inten*(ml>77?.6:1),0,.85);
  }
  if(hoursAhead<=1){const v=ovEff(lat,lon);if(v!=null){const po=clamp(1-Math.exp(-v/25),0,.9);return pk==null?po:.7*po+.3*pk;}}
  return pk??0;
}

// ---------- tiempo ----------
const cacheGet=k=>{try{const o=JSON.parse(localStorage.getItem(k));return o&&Date.now()-o.ts<20*6e4?o.d:null;}catch(e){return null;}};
const cacheSet=(k,d)=>{try{localStorage.setItem(k,JSON.stringify({ts:Date.now(),d}));}catch(e){}};
// nubes del punto: MET Norway (yr.no) en todo el mundo y, en los países nórdicos, también la previsión MEPS
// y la nubosidad observada del FMI. El servidor lo guarda 20 minutos y lo comparte entre usuarios.
async function loadWx(p){
  const j=await getJ(API+'point?lat='+p.lat.toFixed(2)+'&lon='+p.lon.toFixed(2));
  const ok=(j.models||[]).filter(m=>m.t&&m.t.some(v=>v!=null));
  if(!ok.length)throw new Error('sin modelos');
  const master=ok[0];
  const t0=Math.floor(Date.now()/36e5)*3600-3*3600,time=master.time.filter(x=>x>=t0);
  const models=ok.map(m=>{const ix=new Map(m.time.map((x,i)=>[x,i]));const pick=a=>time.map(x=>{const i=ix.get(x);return a&&i!=null?a[i]:null;});
    return{n:m.n,t:pick(m.t),l:pick(m.l),m:pick(m.m),h:pick(m.h)};});
  return{hourly:{time},models,tried:j.nordic?2:1,errs:j.errs,obs:j.obs};
}
// ---------- rejilla del mapa de calor ----------
// El mundo se divide en teselas fijas de 5×5 puntos. Quien mire la misma zona usa la misma tesela,
// que el servidor guarda 1 hora: así 1000 personas en Laponia cuestan lo mismo que una.
let viewReq=0,viewTimer=null,heat=null,overlay=null,selT=null;
const wrap=x=>((x+540)%360)-180;
const STEPS=[4,2,1,.5,.25],TN=5,tiles=new Map();
function pickStep(b){
  const c=Math.cos(clamp(map.getCenter().lat,-80,80)*R),span=Math.max(b.getNorth()-b.getSouth(),(b.getEast()-b.getWest())*c),target=span/9;
  let best=STEPS[0];for(const s of STEPS)if(Math.abs(Math.log(s/target))<Math.abs(Math.log(best/target)))best=s;
  return best;
}
function getTile(s,i,j){
  const per=Math.round(360/(TN*s)),jj=((j%per)+per)%per,key=s+':'+i+':'+jj,old=tiles.get(key);
  if(old&&Date.now()-old.ts<20*6e4)return old.p;
  const c=cacheGet('t:'+key);
  const p=c?Promise.resolve(c):getJ(API+'tile?s='+s+'&i='+i+'&j='+jj).then(d=>{cacheSet('t:'+key,d);return d;});
  p.catch(()=>tiles.delete(key));
  tiles.set(key,{ts:Date.now(),p});return p;
}
async function loadView(){
  if(!map)return;
  const req=++viewReq,bd=map.getBounds();let s=pickStep(bd),a0,a1,b0,b1;
  for(;;){
    a0=Math.max(Math.ceil(-85/s),Math.floor(Math.max(-85,bd.getSouth())/s)-1);a1=Math.min(Math.floor(85/s),Math.ceil(Math.min(85,bd.getNorth())/s)+1);
    b0=Math.floor(bd.getWest()/s)-1;b1=Math.ceil(Math.min(bd.getEast(),bd.getWest()+359)/s)+1;
    const nt=(Math.floor(a1/TN)-Math.floor(a0/TN)+1)*(Math.floor(b1/TN)-Math.floor(b0/TN)+1);
    if(nt<=12||s===STEPS[0])break;s=STEPS[STEPS.indexOf(s)-1];
  }
  const need=new Map();
  for(let ti=Math.floor(a0/TN);ti<=Math.floor(a1/TN);ti++)for(let tj=Math.floor(b0/TN);tj<=Math.floor(b1/TN);tj++)need.set(ti+':'+tj,getTile(s,ti,tj));
  $('heatSt').textContent=tx('Calculando mapa…','Calculating map…');
  const keys=[...need.keys()],res=await Promise.allSettled([...need.values()]);
  if(req!==viewReq)return;
  const T=new Map();let fails=0,err='';
  keys.forEach((k,n)=>{if(res[n].status==='fulfilled')T.set(k,res[n].value);else{fails++;err=res[n].reason.status===429?tx('demasiadas consultas, prueba en un minuto','too many requests, try again in a minute'):(res[n].reason.message||tx('sin conexión','no connection'));}});
  const pts=[],E=[];
  for(let a=a0;a<=a1;a++)for(let c=b0;c<=b1;c++){
    pts.push({lat:a*s,lon:wrap(c*s)});
    const ti=Math.floor(a/TN),tj=Math.floor(c/TN),t=T.get(ti+':'+tj),e=t&&t.e[(a-ti*TN)*TN+(c-tj*TN)];
    E.push(e?{t0:t.t0,e}:null);
  }
  grid={N:a1-a0+1,M:b1-b0+1,s:a0*s,n:a1*s,w:b0*s,e:b1*s,pts,E,noClouds:fails===keys.length,partial:fails>0&&fails<keys.length,err};
  renderHeat(selT||Date.now());
}
function scheduleView(){clearTimeout(viewTimer);viewTimer=setTimeout(loadView,650);}
// nubes que tapan: bajas y medias cuentan enteras; solo se descuenta un poco si es nube alta sola
const effCloud=(t,l,m,h)=>{if(t==null)return null;const lm=Math.max(l??0,m??0);return clamp(Math.max(lm,t-.3*Math.max(0,(h??0)-lm)),0,100);};
const clearOf=cl=>cl==null?.5:Math.pow(1-cl/100,1.5);
function modelClouds(i){
  const out=[];
  for(const M of wx.models){const t=M.t[i];if(t==null)continue;out.push({n:M.n,t,l:M.l[i],m:M.m[i],h:M.h[i],e:effCloud(t,M.l[i],M.m[i],M.h[i])});}
  return out;
}
// consenso: media entre la mediana y el valor más nuboso, para no fiarse del modelo más optimista
function consensus(mc){
  if(!mc.length)return{cl:null,sd:null};
  const v=mc.map(m=>m.e).sort((a,b)=>a-b),med=v.length%2?v[v.length>>1]:(v[v.length/2-1]+v[v.length/2])/2;
  const mean=v.reduce((a,b)=>a+b)/v.length,sd=Math.sqrt(v.reduce((a,b)=>a+(b-mean)**2,0)/v.length);
  return{cl:.75*med+.25*v[v.length-1],sd};
}

// ---------- cálculo ----------
function hourIdx(){const T=wx.hourly.time,now=Date.now()/1000;let i=0;while(i<T.length-1&&T[i+1]<=now)i++;return i;}
function probAt(i){
  const t=wx.hourly.time[i]*1000,ahead=(t-Date.now())/36e5;
  const mc=modelClouds(i);let{cl,sd}=consensus(mc),usedObs=false;
  // la observación real manda en la hora actual (estación a menos de 60 km, dato de menos de 2 h)
  const o=wx.obs;if(o&&o.dist<60&&Math.abs(t-o.t)<2*36e5&&Math.abs(t-Date.now())<2*36e5){cl=cl==null?o.cl:.65*o.cl+.35*cl;usedObs=true;}
  // con menos de 3 fuentes no fiarse: se asume al menos la mitad de nubes de lo incierto
  if(cl!=null&&mc.length<wx.tried&&!usedObs)cl=Math.max(cl,cl+(100-cl)*.35);
  const a=pAurora(pt.lat,pt.lon,t,ahead),dk=dark(sunEl(t,pt.lat,pt.lon)),clear=clearOf(cl),moon=1-.25*moonIllum(t);
  return{t,a,dk,clear,moon,p:a*dk*clear*moon,mc,cl,sd,usedObs};
}
function color(p){
  const st=[[0,[22,50,74]],[.15,[31,111,139]],[.3,[47,191,143]],[.45,[156,255,106]],[.6,[255,228,92]],[.8,[255,92,138]]];
  for(let k=1;k<st.length;k++)if(p<=st[k][0]){const[a,c1]=st[k-1],[b,c2]=st[k],f=(p-a)/(b-a);return'rgb('+c1.map((v,i)=>Math.round(v+(c2[i]-v)*f))+')';}
  return'rgb(255,92,138)';
}
function verdict(p){return p>=.5?tx('Muy buenas opciones','Very good chances'):p>=.3?tx('Opciones razonables','Reasonable chances'):p>=.12?tx('Posible, con suerte','Possible, with luck'):p>=.03?tx('Poco probable','Unlikely'):tx('Prácticamente nula','Practically none');}
const fmtT=t=>new Date(t).toLocaleString(LOC,{weekday:'short',hour:'2-digit',minute:'2-digit'});

function render(){
  if(!wx||!pt)return;
  const i0=hourIdx(),N=Math.min(36,wx.hourly.time.length-i0);
  if(selH<i0||selH>=i0+N)selH=i0;
  const r=probAt(selH);
  $('big').textContent=pct(r.p);$('verdict').textContent=verdict(r.p);
  $('when').textContent=fmtT(r.t)+(selH===i0?tx(' (ahora)',' (now)'):'')+' · '+r.mc.length+(r.mc.length===1?tx(' fuente de nubes',' cloud source'):tx(' fuentes de nubes',' cloud sources'))+
    (r.mc.length<wx.tried?tx(' · ⚠ falta alguna fuente, poco fiable',' · ⚠ a source is missing, less reliable'):r.mc.length<2?tx(' · previsión ECMWF vía MET Norway',' · ECMWF forecast via MET Norway'):r.sd<15?tx(' · coinciden',' · sources agree'):r.sd<30?tx(' · discrepan algo',' · sources differ a little'):tx(' · discrepan mucho',' · sources differ a lot'))+
    (r.usedObs?tx(' · nubes observadas: ',' · observed clouds: ')+wx.obs.octas+tx('/8 octas en estación a ','/8 oktas at a station ')+Math.round(wx.obs.dist)+tx(' km',' km away'):'');
  const F=[[tx('Actividad auroral','Aurora activity'),r.a],[tx('Oscuridad','Darkness'),r.dk],[tx('Cielo despejado','Clear sky'),r.clear],[tx('Luna','Moon'),r.moon]];
  $('factors').innerHTML=F.map(([n,v])=>'<div class="f"><span>'+n+'</span><div class="bar"><i style="width:'+Math.round(v*100)+'%"></i></div><span>'+pct(v)+'</span></div>').join('');
  // línea temporal
  let h='';for(let i=i0;i<i0+N;i++){const q=probAt(i),hr=new Date(q.t).getHours();
    h+='<button data-i="'+i+'" class="'+(i===selH?'sel ':'')+(q.dk===0?'dk':'')+'" title="'+esc(fmtT(q.t)+' · '+pct(q.p))+'"><i style="height:'+Math.max(2,q.p*100)+'%"></i>'+(hr%3===0?hr:'')+'</button>';}
  $('tl').innerHTML=h;
  $('selLbl').textContent=tx('Seleccionada: ','Selected: ')+fmtT(r.t)+' · '+pct(r.p)+tx(' · nubes ',' · clouds ')+(r.cl==null?'?':Math.round(r.cl)+' %');
  const sb=$('tl').querySelector('.sel');if(sb)sb.scrollIntoView({block:'nearest',inline:'nearest'});
  const obsRow=wx.obs?'<tr><td><b>'+tx('Observado FMI','FMI observed')+'</b> ('+Math.round(wx.obs.dist)+' km, '+esc(new Date(wx.obs.t).toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'}))+')</td><td>'+Math.round(wx.obs.cl)+' %</td><td colspan="3">'+wx.obs.octas+tx('/8 octas','/8 oktas')+'</td></tr>':'';
  const errRows=Object.entries(wx.errs||{}).filter(([k,v])=>v).map(([k,v])=>'<tr><td>'+esc(k)+'</td><td colspan="4" class="ko">✗ '+esc(v)+'</td></tr>').join('');
  $('mods').innerHTML=obsRow+r.mc.map(m=>'<tr><td>'+esc(m.n)+'</td>'+[m.t,m.l,m.m,m.h].map(v=>'<td>'+(v==null?'–':Math.round(v)+' %')+'</td>').join('')+'</tr>').join('')+errRows||'<tr><td colspan="5">'+tx('Sin datos','No data')+'</td></tr>';
  renderSpace(r);renderHeat(r.t);
}
function renderSpace(r){
  const s=space||{},kpNow=kpAt(Date.now());
  const next=(s.kp||[]).filter(x=>x.t>Date.now()-3*36e5&&x.t<Date.now()+24*36e5).map(x=>x.kp);
  const ov=ovEff(pt.lat,pt.lon);
  const K=[[kpNow==null?'–':kpNow.toFixed(1),tx('Kp ahora (tiempo real)','Kp now (real time)')],
    [s.kp1m==null?'–':s.kp1m.toFixed(1),tx('Kp estimado 1 min (NOAA)','Estimated Kp, 1 min (NOAA)')],[s.hp30==null?'–':s.hp30.toFixed(1),'Hp30 (GFZ Potsdam)'],[next.length?Math.max(...next).toFixed(1):'–',tx('Kp máx. próximas 24 h','Max Kp next 24 h')],
    [kpAt(r.t)==null?'–':kpAt(r.t).toFixed(1),tx('Kp a la hora elegida','Kp at selected hour')],
    [s.bz==null?'–':s.bz.toFixed(1)+' nT','Bz (30 min)'+(s.bz!=null&&s.bz<-3?tx(' · sur, favorable',' · southward, favourable'):'')],
    [s.speed==null?'–':Math.round(s.speed)+' km/s',tx('Viento solar','Solar wind')],[s.dens==null?'–':s.dens.toFixed(1)+' p/cm³',tx('Densidad','Density')],
    [ov==null?'–':Math.round(ov)+' %',tx('OVATION visible desde aquí','OVATION visible from here')],[magLat(pt.lat,pt.lon).toFixed(1)+'°',tx('Latitud geomagnética','Geomagnetic latitude')],
    [Math.round(moonIllum(r.t)*100)+' %',tx('Luna iluminada','Moon illuminated')],[sunEl(r.t,pt.lat,pt.lon).toFixed(0)+'°',tx('Altura del Sol','Sun altitude')]];
  $('sw').innerHTML=K.map(([b,sp])=>'<div class="k"><b>'+esc(b)+'</b><span>'+esc(sp)+'</span></div>').join('');
  const st=s.st||{},nm={ovation:'OVATION',kp:tx('Kp previsto','Kp forecast'),kp1m:'Kp 1 min',hp30:'Hp30 GFZ',mag:tx('Campo magnético','Magnetic field'),plasma:'Plasma'};
  $('st').innerHTML=tx('Estado: ','Status: ')+Object.keys(nm).map(k=>'<span class="'+(st[k]?'ok':'ko')+'">'+nm[k]+(st[k]?' ✓':' ✗')+'</span>').join(' · ')+
    ' · <span class="'+(wx&&wx.models.length>=wx.tried?'ok':'ko')+'">'+tx('Nubes: ','Clouds: ')+(wx?wx.models.length+'/'+wx.tried+tx(' fuentes',' sources'):'✗')+'</span> · <span class="'+(wx&&wx.obs?'ok':'ko')+'">'+tx('Observación FMI ','FMI observation ')+(wx&&wx.obs?'✓':'✗')+'</span>'+(s.ovTime?tx(' · OVATION válido para ',' · OVATION valid for ')+esc(fmtT(tt(s.ovTime))):'');
}
function rgbOf(p){
  const st=[[0,[22,50,74]],[.15,[31,111,139]],[.3,[47,191,143]],[.45,[156,255,106]],[.6,[255,228,92]],[.8,[255,92,138]]];
  for(let k=1;k<st.length;k++)if(p<=st[k][0]){const[a,c1]=st[k-1],[b,c2]=st[k],f=(p-a)/(b-a);return c1.map((v,i)=>v+(c2[i]-v)*f);}
  return[255,92,138];
}
function bil(A,N,M,fi,fj){
  fi=clamp(fi,0,N-1);fj=clamp(fj,0,M-1);const i=Math.min(N-2,Math.floor(fi)),j=Math.min(M-2,Math.floor(fj)),u=fi-i,v=fj-j;
  const g=(a,b)=>A[a*M+b];const q=[g(i,j),g(i,j+1),g(i+1,j),g(i+1,j+1)];if(q.some(x=>x==null))return q.find(x=>x!=null)??null;
  return(1-u)*((1-v)*q[0]+v*q[1])+u*((1-v)*q[2]+v*q[3]);
}
function heatAt(lat,lon){
  if(!heat)return null;const g=heat.g;let lo=lon;while(lo<g.w)lo+=360;while(lo>g.w+360)lo-=360;
  const fi=(lat-g.s)/(g.n-g.s)*(g.N-1),fj=(lo-g.w)/(g.e-g.w)*(g.M-1);
  if(fi<0||fi>g.N-1||fj<0||fj>g.M-1)return null;
  return{p:bil(heat.P,g.N,g.M,fi,fj),cl:bil(heat.C,g.N,g.M,fi,fj)};
}
function renderHeat(t){
  selT=t;if(!map||!grid)return;
  const g=grid,ahead=(t-Date.now())/36e5,moon=1-.25*moonIllum(t),P=[],C=[];
  g.pts.forEach((q,n)=>{const d=g.E[n],k=d?Math.round((t/1000-d.t0)/3600):-1,cl=d&&k>=0&&k<d.e.length?d.e[k]:null;
    C.push(cl);P.push(pAurora(q.lat,q.lon,t,ahead)*dark(sunEl(t,q.lat,q.lon))*clearOf(cl)*moon);});
  heat={g,P,C};
  const z=map.getZoom(),a=map.project([g.n,g.w],z),b=map.project([g.s,g.e],z),pw=b.x-a.x,ph=b.y-a.y;
  const W=180,Hh=clamp(Math.round(W*ph/pw),40,360),cv=document.createElement('canvas');cv.width=W;cv.height=Hh;
  const ctx=cv.getContext('2d'),img=ctx.createImageData(W,Hh);
  const rowLat=[...Array(Hh)].map((_,y)=>map.unproject([a.x,a.y+ph*(y+.5)/Hh],z).lat);
  const colLon=[...Array(W)].map((_,x)=>g.w+(g.e-g.w)*(x+.5)/W);
  for(let y=0;y<Hh;y++){const fi=(rowLat[y]-g.s)/(g.n-g.s)*(g.N-1);
    for(let x=0;x<W;x++){const p=bil(P,g.N,g.M,fi,(colLon[x]-g.w)/(g.e-g.w)*(g.M-1)),o=(y*W+x)*4;
      if(p==null){img.data[o+3]=0;continue;}
      const c=rgbOf(p);img.data[o]=c[0];img.data[o+1]=c[1];img.data[o+2]=c[2];img.data[o+3]=255*(p<.01?.1:clamp(.25+p*1.2,.25,.7));}}
  ctx.putImageData(img,0,0);
  if(overlay)overlay.remove();
  overlay=L.imageOverlay(cv.toDataURL(),[[g.s,g.w],[g.n,g.e]],{interactive:false,className:'heat'}).addTo(map);
  const mx=Math.max(...P.filter(x=>x!=null));
  $('heatSt').textContent=fmtT(t)+tx(' · máx. ',' · max. ')+(isFinite(mx)?pct(mx):'–')+(g.noClouds?tx(' · SIN NUBES (',' · NO CLOUD DATA (')+g.err+')':g.partial?tx(' · faltan nubes en parte del mapa',' · cloud data missing for part of the map'):'');
}

// ---------- flujo ----------
async function go(p,label,keepView,noSave){
  pt=p;ptLabel=label;if(!keepView)selH=0;wx=null;
  if(!noSave)try{localStorage.setItem('aur-pt',JSON.stringify(p));}catch(e){}
  $('where').textContent=(label?label+' · ':'')+p.lat.toFixed(4)+', '+p.lon.toFixed(4);
  msg(tx('Consultando NOAA y modelos meteorológicos…','Checking NOAA and weather models…'));
  if(map){if(!keepView){map.setView([p.lat,p.lon],6);scheduleView();}if(mk)mk.remove();mk=L.circleMarker([p.lat,p.lon],{radius:7,color:'#fff',weight:2,fillColor:'#ff5c8a',fillOpacity:1}).addTo(map);}
  const [s,w]=await Promise.allSettled([space?Promise.resolve(space):loadSpace(),loadWx(p)]);
  if(s.status==='fulfilled')space=s.value;
  if(w.status==='fulfilled')wx=w.value;
  if(!wx){msg(tx('No se pudo obtener la previsión meteorológica. Revisa la conexión.','Could not get the weather forecast. Check your connection.'));renderSpace({t:Date.now()});return;}
  msg(tx('Actualizado ','Updated ')+new Date().toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'})+tx('. Mueve el mapa para ver otras zonas; toca un sitio para ver su %.','. Move the map to see other areas; tap a spot to see its %.'));
  render();
}
async function fromText(s){
  if(!s.trim())return;
  if(/goo\.gl|maps\.app/.test(s)&&!parsePoint(s)){msg(tx('Los enlaces cortos (maps.app.goo.gl) no se pueden abrir desde aquí. En Google Maps mantén pulsado el punto y copia las coordenadas que aparecen arriba.','Short links (maps.app.goo.gl) cannot be opened from here. In Google Maps, long-press the spot and copy the coordinates shown at the top.'));return;}
  const p=parsePoint(s);if(p)return go(p);
  msg(tx('Buscando lugar…','Searching place…'));
  try{const g=await geocode(s);g?go(g,g.name):msg(tx('No encuentro ese lugar. Prueba con coordenadas.','Place not found. Try coordinates.'));}catch(e){msg(tx('Error buscando el lugar.','Error searching for the place.'));}
}
$('f').addEventListener('submit',e=>{e.preventDefault();fromText($('q').value);});
$('geo').addEventListener('click',()=>{
  if(!navigator.geolocation)return msg(tx('Este navegador no da la ubicación.','This browser cannot share your location.'));
  msg(tx('Pidiendo ubicación…','Getting your location…'));
  navigator.geolocation.getCurrentPosition(p=>go({lat:+p.coords.latitude.toFixed(4),lon:+p.coords.longitude.toFixed(4)},tx('Tu ubicación','Your location')),()=>msg(tx('No se pudo obtener la ubicación.','Could not get your location.')));
});
$('tl').addEventListener('click',e=>{const b=e.target.closest('button');if(b){selH=+b.dataset.i;render();}});
setInterval(()=>{space=null;if(pt)go(pt,ptLabel,true,true);},15*6e4);

if(window.L){
  map=L.map('map',{zoomControl:true}).setView([66.5,25.7],5);
  const attr='<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  let base=null;
  try{if(L.maplibreGL&&window.maplibregl)base=L.maplibreGL({style:'https://tiles.openfreemap.org/styles/dark',attribution:attr}).addTo(map);}catch(e){base=null;}
  if(base)map.attributionControl.addAttribution(attr);
  if(!base)L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap',maxZoom:16}).addTo(map);
  map.on('moveend',scheduleView);
  map.on('click',e=>{
    const v=heatAt(e.latlng.lat,e.latlng.lng),d=document.createElement('div');d.className='pop';
    const b0=document.createElement('b');b0.textContent=v&&v.p!=null?pct(v.p):'–';d.append(b0,document.createElement('br'));
    d.append(tx('Nubes ≈ ','Clouds ≈ ')+(v&&v.cl!=null?Math.round(v.cl)+' %':'?'));
    const bt=document.createElement('button');bt.textContent=tx('Detalle aquí','Details here');
    bt.onclick=()=>{map.closePopup();go({lat:+e.latlng.lat.toFixed(4),lon:+wrap(e.latlng.lng).toFixed(4)},null,true);};
    d.append(bt);L.popup().setLatLng(e.latlng).setContent(d).openOn(map);});
}
let saved=null;try{saved=JSON.parse(localStorage.getItem('aur-pt'));}catch(e){}
if(CFG.lat)go({lat:+CFG.lat,lon:+CFG.lon},CFG.place,false,true);
else go(saved&&isFinite(saved.lat)?saved:{lat:66.5039,lon:25.7294},saved?null:'Rovaniemi');
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('/sw.js').catch(()=>{});
}
