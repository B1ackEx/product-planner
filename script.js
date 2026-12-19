const KEY='i2m-planner-v1',$=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const PKR=n=>'PKR '+Math.round(n).toLocaleString('en-US');
const STAGES=[['Idea generation','Collect many ideas.'],['Screening','Drop weak ideas using the scorecard.'],['Concept development','Describe the product for the buyer you target.'],['Commercial feasibility','Check demand, cost and profit.'],['Product development','Build a working prototype.'],['Test marketing','Sell in a small area first.'],['Commercialization','Launch to the full market.']];
const CRIT=['Market demand','Fit with our skills','Low cost to build','Low competition','Profit potential'];
const FACTS={Internal:['Marketing objective (survival, profit or share)','Marketing-mix strategy','Fixed and variable costs','Who in the team sets prices'],External:['Market and demand','Competitors\' prices and offers','Economy (inflation, taxes)','Reseller margins','Government rules']};
const NF=Object.values(FACTS).flat().length;
const DIST=[['Direct','We sell straight to buyers: own website, WhatsApp, social media.','Higher profit per unit and close contact with buyers. We handle delivery and support ourselves.'],['Indirect','We sell through shops or wholesalers.','Reaches many places fast. Resellers keep a share of the price and we meet buyers less.'],['Dual','We sell directly and through shops.','Wide reach plus a direct channel. Our own price must not undercut the shops.']];
const seed=()=>({name:'RouterLife',nid:5,ideas:[{id:1,t:'RouterLife router backup',d:'A small battery box that keeps a home Wi-Fi router running during load-shedding.'},{id:2,t:'Rickshaw phone charger',d:'USB charging point and phone holder for rickshaw and bike drivers.'},{id:3,t:'Foldable study lamp',d:'Rechargeable lamp for students that folds flat.'},{id:4,t:'Warming lunch box',d:'Keeps a meal warm for office workers.'}],w:[5,3,4,3,5],sc:{1:[5,4,3,3,4],2:[3,3,3,2,3],3:[3,4,4,2,2],4:[2,2,2,4,2]},pid:null,stage:3,cost:2200,fixed:150000,price:3500,comp:4200,f:{},dist:2});
const load=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.ideas)&&Array.isArray(d.w))return d}catch(e){}return seed()};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let S=load(),editing=null;
const total=id=>{const s=S.sc[id]||[],W=S.w.reduce((a,b)=>a+b,0)||1;return S.w.reduce((a,w,i)=>a+w*(s[i]||1),0)/(5*W)*100};
const ranked=()=>[...S.ideas].sort((a,b)=>total(b.id)-total(a.id));
const ready=()=>{const p=prod(),m=S.price?(S.price-S.cost)/S.price:0,n=Object.values(S.f).filter(Boolean).length;return Math.round(25*(S.stage/6+n/NF+Math.min(Math.max(m/.4,0),1)+(p?total(p.id)/100:0)))};
const bep=()=>{const m=S.price-S.cost;return m>0?S.fixed/m:null};
const prod=()=>S.ideas.find(x=>x.id==S.pid)||ranked()[0]||null;
function rHead(){const p=prod();$('#pname').textContent=p?p.t:'add an idea first'}
function rIdeas(){const p=prod();$('#ilist').innerHTML=S.ideas.length?S.ideas.map(i=>{const on=p&&p.id==i.id;return`<li${on?' class="plan"':''}><h3>${esc(i.t)}</h3>${on?`<span class="tag">Planning this${S.pid?'':' (top score)'}</span>`:''}<p>${esc(i.d)}</p><div class="row">${on?(S.pid?'<button class="sm" data-plan="auto">Follow top score</button>':''):`<button class="sm" data-plan="${i.id}">Plan this</button>`}<button class="sm ghost" data-edit="${i.id}">Edit</button><button class="sm ghost" data-del="${i.id}">Delete</button></div></li>`}).join(''):'<li>No ideas yet. Add one above.</li>'}
function rScore(){const p=prod();$('#stable').innerHTML=`<thead><tr><th>Rank</th><th>Idea</th>${CRIT.map((c,i)=>`<th>${c}<label class="wl">Weight <input type="number" min="1" max="10" value="${S.w[i]}" data-w="${i}" aria-label="Weight for ${c}"></label></th>`).join('')}<th>Score</th></tr></thead><tbody>${ranked().map((x,r)=>`<tr${p&&p.id==x.id?' class="plan"':''}><td>${r+1}</td><td>${esc(x.t)}${p&&p.id==x.id?' <span class="tag">Planning</span>':''}</td>${CRIT.map((c,i)=>`<td><select data-s="${x.id}.${i}" aria-label="${esc(x.t)}: ${c}">${[1,2,3,4,5].map(n=>`<option${(S.sc[x.id]||[])[i]==n?' selected':''}>${n}</option>`).join('')}</select></td>`).join('')}<td><b>${Math.round(total(x.id))}</b>/100<div class="meter"><i style="width:${total(x.id)}%"></i></div></td></tr>`).join('')}</tbody>`}
function rStage(){$('#slist').innerHTML=STAGES.map((s,i)=>`<li><button class="st ${i<S.stage?'done':i==S.stage?'cur':''}" data-stage="${i}" aria-current="${i==S.stage}"><b>${i+1}. ${s[0]}</b><span>${s[1]}</span><em>${i<S.stage?'Done':i==S.stage?'Now':'Next'}</em></button></li>`).join('')}
function rPrice(){const m=S.price-S.cost,pc=S.price?m/S.price*100:0,df=S.price-S.comp,dp=S.comp?df/S.comp*100:0,mx=Math.max(S.price,S.comp,1);
const v=!S.comp?'Add a competitor price to compare.':Math.abs(dp)<.5?'About the same price as the competitor.':df<0?`${Math.abs(dp).toFixed(0)}% cheaper than the competitor.`:`${dp.toFixed(0)}% more expensive than the competitor.`;
$('#pout').innerHTML=`<div class="bars"><div><span>Our price ${PKR(S.price)}</span><div class="b us" style="width:${S.price/mx*100}%"></div></div><div><span>Competitor ${PKR(S.comp)}</span><div class="b" style="width:${S.comp/mx*100}%"></div></div></div><p><b>${v}</b></p><p>Profit per unit: ${PKR(m)} (${pc.toFixed(0)}% of price)${m<=0?'. The price is not above cost.':''}</p>`}
function rFact(){let n=0;$('#facts').innerHTML=Object.entries(FACTS).map(([g,a])=>`<div><h3>${g} factors</h3>${a.map((x,i)=>{const k=g+i,c=!!S.f[k];n+=c;return`<label class="chk"><input type="checkbox" data-f="${k}"${c?' checked':''}> ${x}</label>`}).join('')}</div>`).join('');$('#fcount').textContent=`${n} of ${NF} factors checked`}
function rBE(){const b=bep();
if(b===null){$('#chart').innerHTML='';$('#bemsg').textContent='The price must be above the unit cost to break even. Raise the price or cut the cost.';return}
const mu=Math.max(b*2,10),W=400,H=260,L=54,B=36,T=14,R=12,ym=Math.max(S.price*mu,S.fixed+S.cost*mu,1),X=u=>L+u/mu*(W-L-R),Y=v=>H-B-v/ym*(H-B-T),k=v=>v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e3?Math.round(v/1e3)+'k':Math.round(v);
$('#chart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Break-even chart. Sales revenue crosses total cost at ${Math.ceil(b)} units."><path class="ax" d="M${L} ${T}V${H-B}H${W-R}"/><path class="fx" d="M${X(0)} ${Y(S.fixed)}H${X(mu)}"/><path class="tc" d="M${X(0)} ${Y(S.fixed)}L${X(mu)} ${Y(S.fixed+S.cost*mu)}"/><path class="rev" d="M${X(0)} ${Y(0)}L${X(mu)} ${Y(S.price*mu)}"/><circle cx="${X(b)}" cy="${Y(b*S.price)}" r="5" fill="#14212B"/><text x="${X(b)}" y="${Y(b*S.price)-10}" text-anchor="middle">Break-even</text><text x="${L-6}" y="${H-B+4}" text-anchor="end">0</text><text x="${L-6}" y="${T+8}" text-anchor="end">${k(ym)}</text><text x="${L}" y="${H-B+16}" text-anchor="middle">0</text><text x="${X(b)}" y="${H-B+16}" text-anchor="middle">${Math.ceil(b)}</text><text x="${X(mu)}" y="${H-B+16}" text-anchor="end">${Math.round(mu)}</text><text x="${(L+W-R)/2}" y="${H-6}" text-anchor="middle">Units sold (money in PKR)</text><text x="${L+8}" y="${T+12}" style="fill:#C2410C">Sales revenue</text><text x="${L+8}" y="${T+28}" style="fill:#14212B">Total cost</text><text x="${L+8}" y="${T+44}">Fixed cost</text></svg>`;
$('#bemsg').innerHTML=`<b>Break-even: ${Math.ceil(b).toLocaleString('en-US')} units</b>, or ${PKR(Math.ceil(b)*S.price)} in sales. Selling more than this makes a profit.`}
function rDist(){$('#dbtns').innerHTML=DIST.map((d,i)=>`<button class="opt${i==S.dist?' on':''}" data-dist="${i}" aria-pressed="${i==S.dist}"><b>${d[0]}</b><span>${d[1]}</span></button>`).join('');$('#dtext').textContent=DIST[S.dist][2]}
function rSum(){rHead();rIdeas();const p=prod(),R=ranked(),b=bep(),n=Object.values(S.f).filter(Boolean).length,m=S.price-S.cost;
const rows=[['Product',p?p.t:'No idea yet'],['What it is',p&&p.d?p.d:'No note added'],['Score and rank',p?`${Math.round(total(p.id))}/100, rank ${R.findIndex(x=>x.id==p.id)+1} of ${R.length}`:'No ideas yet'],['Stage',`${S.stage+1} of 7: ${STAGES[S.stage][0]}`],['Launch readiness',ready()+'%'],['Price',`${PKR(S.price)} (competitor ${PKR(S.comp)})`],['Profit per unit',PKR(m)+(S.price?` (${(m/S.price*100).toFixed(0)}%)`:'')],['Break-even',b===null?'Not reachable at this price':`${Math.ceil(b).toLocaleString('en-US')} units (${PKR(Math.ceil(b)*S.price)} in sales)`],['Pricing factors checked',`${n} of ${NF}`],['Distribution',DIST[S.dist][0]]];
$('#sumlist').innerHTML=rows.map(x=>`<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('');$('#rbar').style.width=ready()+'%';$('#sdate').textContent='Prepared on '+new Date().toLocaleDateString('en-GB')}
const rAll=()=>{rIdeas();rScore();rStage();rPrice();rFact();rBE();rDist();rSum()};
function stopEdit(){editing=null;$('#iform').reset();$('#isave').textContent='Add idea';$('#icancel').hidden=true}
$('#iform').onsubmit=e=>{e.preventDefault();const t=$('#itext').value.trim(),d=$('#idesc').value.trim();if(!t)return;
if(editing){const i=S.ideas.find(x=>x.id==editing);i.t=t;i.d=d}else{const id=S.nid++;S.ideas.push({id,t,d});S.sc[id]=[3,3,3,3,3]}
stopEdit();save();rIdeas();rScore();rSum()};
$('#icancel').onclick=stopEdit;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.edit){const i=S.ideas.find(x=>x.id==d.edit);editing=i.id;$('#itext').value=i.t;$('#idesc').value=i.d;$('#isave').textContent='Save changes';$('#icancel').hidden=false;$('#itext').focus()}
else if(d.del){if(confirm('Delete this idea?')){S.ideas=S.ideas.filter(x=>x.id!=d.del);delete S.sc[d.del];if(editing==d.del)stopEdit();if(S.pid==d.del)S.pid=null;save();rIdeas();rScore();rSum()}}
else if(d.plan){S.pid=d.plan=='auto'?null:+d.plan;save();rScore();rSum()}
else if(d.stage!==undefined){S.stage=+d.stage;save();rStage();rSum()}
else if(d.dist!==undefined){S.dist=+d.dist;save();rDist();rSum()}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
if(d.w!==undefined){S.w[+d.w]=Math.min(10,Math.max(1,+t.value||1));save();rScore();rSum()}
else if(d.s){const[id,i]=d.s.split('.');S.sc[id][+i]=+t.value;save();rScore();rSum()}
else if(d.f){S.f[d.f]=t.checked;save();rFact();rSum()}});
function init(){['cost','price','comp','fixed'].forEach(k=>{const el=$('#'+k);el.value=S[k];el.oninput=()=>{S[k]=Math.max(0,+el.value||0);save();rPrice();rBE();rSum()}});rAll()}
$('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({exported:new Date().toISOString(),...S},null,2)],{type:'application/json'}));a.download='product-plan.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('#reset').onclick=()=>{if(confirm('Reset everything to the sample plan?')){S=seed();stopEdit();save();init()}};
$('#import').onclick=()=>$('#ifile').click();
$('#ifile').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{const d=JSON.parse(t);if(!Array.isArray(d.ideas)||!Array.isArray(d.w))throw 0;delete d.exported;S={...seed(),...d};stopEdit();save();init()}).catch(()=>alert('That file is not a saved plan.'));e.target.value=''};
$('#print').onclick=()=>window.print();
init();
