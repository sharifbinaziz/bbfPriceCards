const IMG={BN:"images/bagdad-foods-bn.png",EN:"images/bagdad-foods-en.png",BBF:"images/bagdad-bread-factory.png",FI:"images/fiesta-logo.png"};
const L={fiesta:`Nimki|নিমকি|220/kg
Vanilla Pastry|ভ্যানিলা পেস্ট্রি|70
Chocolate Pastry|চকলেট পেস্ট্রি|80
Jam Pastry|জ্যাম পেস্ট্রি|40
Pound Biscuits|পাউন্ড বিস্কুট|400/kg
Badami Biscuit|বাদামী বিস্কুট|400/kg
Chocolate Biscuits|চকলেট বিস্কুট|400/kg
Chinese Patties|চাইনিজ পেটিস|20
Jhal Papri|ঝাল পাপড়ি|350/kg
Mishti Papri|মিষ্টি পাপড়ি|350/kg
Butter Bun|বাটার বন|10
Cream Roll|ক্রিম রোল|15
Piece Cake|পিস কেক|15
Box Cake|বক্স কেক|100
Fruit Cake|ফ্রুট কেক|200
Bakarkhani|বাকরখানি|15
Apple Patties|আপেল পেটিস|20
Donut|ডোনাট|30
Danish|ডেনিস|10
Top Cake|টপ কেক|15
Jhal Patties|ঝাল পেটিস|20
Soft Roll|সফট রোল|30
SP Patties|এসপি পেটিস|30
Chicken Roll|চিকেন রোল|30
Vegetable Roll|সবজি রোল|20
Chicken Samosa|চিকেন সমুচা|15
Samosa|সমুচা|10
Chicken Burger|চিকেন বার্গার|80
Shingara|সিঙ্গারা|10
Chop Burger|চপ বার্গার|50
Chicken Sub Burger|চিকেন সাব বার্গার|50
Hotdog|হটডগ|40
Pizza|পিজ্জা|70
Mishti Patties|মিষ্টি পেটিস|15
Danish|ডেনিস|50
Chanachur|চানাচুর|300/kg`,
bagdad:`Nimki|নিমকি|220/kg
Vanilla Pastry|ভ্যানিলা পেস্ট্রি|70
Chocolate Pastry|চকলেট পেস্ট্রি|80
Jam Pastry|জ্যাম পেস্ট্রি|40
Pera|পেরা|350/kg
Kodom Laddu|কদম লাড্ডু|330/kg
Shemai Laddu|সেমাই লাড্ডু|330/kg
Balushai|বালুশাই|400/kg
Cream Malai|ক্রিম মালাই|400/kg
Cream Jam|ক্রিম জাম|400/kg
Anarkoli|আনারকলি|65
Nagini|নাগিনী|65
Pink Jam|গোলাপি জাম|400/kg
White Sweet|সাদা মিষ্টি|350/kg
Black Sweet|কালো মিষ্টি|350/kg
Rashgolla|রসগোল্লা|400/kg
Pound Biscuits|পাউন্ড বিস্কুট|320/kg
Badami Biscuit|বাদামী বিস্কুট|400/kg
Chocolate Biscuits|চকলেট বিস্কুট|400/kg
Chinese Patties|চাইনিজ পেটিস|20
Jhal Papri|ঝাল পাপড়ি|350/kg
Mishti Papri|মিষ্টি পাপড়ি|350/kg
Butter Bun|বাটার বন|10
Cream Roll|ক্রিম রোল|15
Piece Cake|পিস কেক|15
Box Cake|বক্স কেক|100
Fruit Cake|ফ্রুট কেক|200
Bakarkhani|বাকরখানি|15
Apple Patties|আপেল পেটিস|20
Barfi|বরফি|10
Donut|ডোনাট|35
Danish|ডেনিস|10
Top Cake|টপ কেক|15
Jhal Patties|ঝাল পেটিস|20
Soft Roll|সফট রোল|30
SP Patties|এসপি পেটিস|30
Chicken Roll|চিকেন রোল|30
Vegetable Roll|সবজি রোল|20
Chicken Samosa|চিকেন সমুচা|15
Samosa|সমুচা|10
Chicken Burger|চিকেন বার্গার|80
Shingara|সিঙ্গারা|10
Chop Burger|চপ বার্গার|50
Chicken Sub Burger|চিকেন সাব বার্গার|50
Hotdog|হটডগ|40
Pizza|পিজ্জা|70
Mishti Patties|মিষ্টি পেটিস|15
Jilapi|জিলাপি|250/kg
Danish|ডেনিস|50
White Black Mix Sweets|সাদাকালো মিষ্টি|350/kg
Shandesh|সন্দেশ|550/kg
Chanachur|চানাচুর|300/kg`};
const NAMES={fiesta:'Fiesta',bagdad:'Bagdad Foods'};
const parse=s=>s.split("\n").map(l=>{const[en,bn,p]=l.split("|");return{en,bn,price:p.replace("/kg",""),unit:p.endsWith("/kg")?"/kg":""}});
const defaults=()=>({fiesta:parse(L.fiesta),bagdad:parse(L.bagdad)});
let S={brand:"fiesta",data:defaults()};
const KEY="price-card-maker-v1";
try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);if(o&&o.data&&o.data.fiesta&&o.data.bagdad){S=o}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cur=()=>S.data[S.brand];
const xl=()=>S.only?cur().filter(x=>x.sel):cur();
function msg(t,err){const m=$("msg");m.textContent=t||"";m.className=err?"err":""}

/* ---- card markup ---- */
function cardHTML(brand,i,it){
  const left=i%2===0,x=left?77:305,y=130+119*Math.floor(i/2);
  const len=[...(it.bn||"")].length,cls=len>24?" s2":len>18?" s1":"";
  const u=it.unit?`<span class="u">${esc(it.unit)}</span>`:"";
  const price=`<div class="p"><span class="t">৳</span><span class="v">${esc(it.price)}</span>${u}</div>`;
  const txt=`<div class="n${cls}">${esc(it.bn)}</div><div class="e">${esc(it.en)}</div>`;
  if(brand==="bagdad"){
    const lg=left?`<img class="logo bn" src="${IMG.BN}">`:`<img class="logo en" src="${IMG.EN}">`;
    return `<div class="card b" style="left:${x}pt;top:${y}pt"><div class="in"><div class="hd">${lg}</div><div class="bd"><img class="wm" src="${IMG.BBF}">${txt}${price}</div></div></div>`;
  }
  return `<div class="card f" style="left:${x}pt;top:${y}pt"><div class="in"><img class="wm" src="${IMG.BBF}"><div class="hd"><img src="${IMG.FI}"></div>${txt}${price}</div></div>`;
}
function marks(){
  let h="";
  [71,302,533].forEach(x=>h+=`<div class="m mv" style="left:${x}pt;top:105pt"></div><div class="m mv" style="left:${x}pt;top:738pt"></div>`);
  [124,...[1,2,3,4].map(k=>130+119*k-6.5),130+119*4+107+6].forEach(y=>h+=`<div class="m mh" style="left:52pt;top:${y}pt"></div><div class="m mh" style="left:530pt;top:${y}pt"></div>`);
  return h;
}
function pagesHTML(a){
  a=a||xl();const out=[];
  for(let p=0;p<a.length;p+=10)out.push(`<div class="pg">${a.slice(p,p+10).map((it,i)=>cardHTML(S.brand,i,it)).join("")}${marks()}</div>`);
  return out;
}

/* ---- preview ---- */
let pt=0;
function renderPreview(){
  const pv=$("pv"),pgs=pagesHTML(),w=Math.max(280,pv.clientWidth-28),z=Math.min(1,w/794);
  pv.style.setProperty("--z",z.toFixed(3));
  if(!pgs.length){pv.innerHTML='<div class="empty">'+(S.only?"No cards selected. Tick the boxes next to the products you want to print.":"No cards yet. Tap “+ Add product”.")+'</div>'}
  else pv.innerHTML=pgs.map((p,i)=>`<div class="pgbox"><div class="pgbar"><span>Page ${i+1}</span><button class="b" data-p="${i}">Export this page</button></div><div class="pgwrap">${p}</div></div>`).join("");
  pv.querySelectorAll("button[data-p]").forEach(b=>b.addEventListener("click",()=>doExport(+b.dataset.p)));
  const n=cur().filter(x=>x.sel).length;
  $("pages").textContent=pgs.length+(pgs.length===1?" page":" pages")+" · A4";
  $("count").textContent=cur().length+" cards · "+n+" selected";
  $("exp").textContent=S.only?"Export selected PDF":"Export all PDF";
}
const later=()=>{clearTimeout(pt);pt=setTimeout(()=>{renderPreview();save()},150)};

/* ---- editor ---- */
function renderRows(focusLast){
  const box=$("rows");box.innerHTML="";
  cur().forEach((it,i)=>{
    const r=document.createElement("div");r.className="row";
    r.innerHTML=`<input type="checkbox" class="ck" title="Select for printing"><span class="no">${i+1}</span><input data-k="bn" placeholder="বাংলা নাম"><input data-k="en" placeholder="English name"><input class="pr" data-k="price" inputmode="decimal" placeholder="Price"><input class="un" data-k="unit" placeholder="/kg"><span class="ic"><button title="Move up" data-a="up">↑</button><button title="Move down" data-a="dn">↓</button><button title="Delete" data-a="del">✕</button></span>`;
    const ck=r.querySelector(".ck");ck.checked=!!it.sel;ck.addEventListener("change",()=>{it.sel=ck.checked;renderPreview();save()});
    r.querySelectorAll("input[data-k]").forEach(inp=>{inp.value=it[inp.dataset.k]||"";inp.addEventListener("input",()=>{it[inp.dataset.k]=inp.value;later()})});
    r.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
      const a=cur(),act=b.dataset.a;
      if(act==="del")a.splice(i,1);
      else if(act==="up"&&i>0)[a[i-1],a[i]]=[a[i],a[i-1]];
      else if(act==="dn"&&i<a.length-1)[a[i+1],a[i]]=[a[i],a[i+1]];
      else return;
      renderRows();renderPreview();save();
    }));
    box.appendChild(r);
  });
  if(focusLast){const rs=box.querySelectorAll(".row");const l=rs[rs.length-1];if(l){l.scrollIntoView({block:"nearest"});l.querySelector("input[data-k]").focus()}}
}
function setMode(only){S.only=!!only;document.querySelectorAll("#mode button").forEach(x=>x.classList.toggle("on",(x.dataset.m==="sel")===S.only));renderPreview();save()}
document.querySelectorAll("#mode button").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.m==="sel")));
function selAll(v){cur().forEach(x=>x.sel=v);renderRows();renderPreview();save()}
$("sall").addEventListener("click",()=>selAll(true));$("snone").addEventListener("click",()=>selAll(false));
function setBrand(b){
  S.brand=b;document.querySelectorAll("#brands button").forEach(x=>x.classList.toggle("on",x.dataset.b===b));
  msg("");renderRows();setMode(S.only);
}
document.querySelectorAll("#brands button").forEach(b=>b.addEventListener("click",()=>setBrand(b.dataset.b)));
$("add").addEventListener("click",()=>{cur().push({bn:"",en:"",price:"",unit:""});renderRows(true);renderPreview();save()});
let rc=0;
$("reset").addEventListener("click",()=>{
  const b=$("reset");
  if(!rc){rc=1;b.textContent="Tap again to reset "+NAMES[S.brand];setTimeout(()=>{rc=0;b.textContent="Reset list"},3500);return}
  rc=0;b.textContent="Reset list";S.data[S.brand]=defaults()[S.brand];renderRows();renderPreview();save();msg("List reset to the original.");
});
window.addEventListener("resize",()=>{clearTimeout(pt);pt=setTimeout(renderPreview,150)});

/* ---- PDF export ---- */
async function buildPdf(only){
  try{await document.fonts.load('700 20px "Hind Siliguri"',"নিমকি");await document.fonts.load('400 10px "Hind Siliguri"',"Nimki");await document.fonts.ready}catch(e){}
  const host=$("xhost");let list=pagesHTML();if(only!=null)list=[list[only]];host.innerHTML=list.join("");
  const imgs=[...host.querySelectorAll("img")];
  await Promise.all(imgs.map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})));
  const {jsPDF}=window.jspdf,pdf=new jsPDF({unit:"pt",format:"a4",orientation:"portrait"});
  const pgs=[...host.querySelectorAll(".pg")];
  for(let i=0;i<pgs.length;i++){
    msg(`Rendering page ${i+1} of ${pgs.length}…`);
    const c=await html2canvas(pgs[i],{scale:3,backgroundColor:"#ffffff",useCORS:true,logging:false});
    if(i)pdf.addPage();
    pdf.addImage(c.toDataURL("image/jpeg",0.95),"JPEG",0,0,595.28,841.89);
  }
  host.innerHTML="";
  return pdf.output("blob");
}
window.__buildPdf=buildPdf;
async function doExport(only){
  if(!xl().length){msg(S.only?"Select at least one card first.":"Add a card first.",true);return}
  const btns=document.querySelectorAll("#exp,#pv button");btns.forEach(b=>b.disabled=true);msg("Preparing PDF…");
  try{
    if(!window.html2canvas||!window.jspdf)throw new Error("PDF tools failed to load. Check your connection and reload.");
    const blob=await buildPdf(only);
    const fn=NAMES[S.brand].replace(/\s+/g,"")+"PriceCards"+(S.only?"-selected":"")+(only!=null?"-page"+(only+1):"")+".pdf";
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    msg("PDF ready ✓");
  }catch(e){msg((e&&e.message)||"Export failed.",true)}
  btns.forEach(b=>b.disabled=false);
}
$("exp").addEventListener("click",()=>doExport(null));

setBrand(S.brand);
