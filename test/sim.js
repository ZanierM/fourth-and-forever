const F=require('./load.js');
const N=+process.argv[2]||1000, bot=process.argv[3]||'sensible', only=process.argv[4];
const val=o=>{ // how a sensible player reads the chips
  let s=0; for(const [k,t] of (o.chips||[])){ if(t==='Ends your career') s-=99; else s+= k==='good'?1:k==='bad'?-.8:0; if(/Long shot|A long/.test(t)) s-=.4 } return s };
function choose(c){ const v=F.view(c), n=v.opts.length; const G=F.G;
  if(bot==='random'){ // never quits on purpose
    const ok=v.opts.map((o,i)=>i).filter(i=>!/Retire|Call it a day|Go home for good/.test(v.opts[i].t)); return ok[Math.floor(Math.random()*ok.length)] ?? 0 }
  if(c.k==='move'&&G.step==='offer') return n>2? (Math.random()<.5?1:Math.random()<.6?2:0) : 0;
  if(c.k==='move'&&G.step==='college'){ const d=c.opts.findIndex(o=>o.a==='declare'); if(d>=0){ const m=/around pick (\d+)/.exec(F.projection()); const k=m?+m[1]:/first five|top twelve/.test(F.projection())?5:400; if(k<=70||G.colY>=5) return d; if(G.colY===3&&k>70) return Math.random()<.4?d:0; return Math.random()<.6?d:0 }
     // move for playing time
     const st=c.opts.findIndex(o=>/start/.test(o.sub)); return st>=0?st:0 }
  if(c.k==='sign'||c.k==='cut'){ let b=0,bs=-1e9; c.opts.forEach((o,i)=>{ if(o.a==='retire') return; const start=/start/i.test(o.sub2||'')?1.35:/share/i.test(o.sub2||'')?1.05:.7; const s=(o.con.aav+1.5)*start*(1+Math.random()*.25); if(s>bs){bs=s;b=i} }); return b }
  if(c.k==='quiet') return Math.random()<.5?0:1;
  if(c.k==='deadline') return 0; if(c.k==='hurt') return 1; if(c.k==='tag') return 0; if(c.k==='extend') return Math.random()<.6?0:1; if(c.k==='paycut') return 0; if(c.k==='rehab') return 1;
  if(c.id==='onemore') return G.mil>88||F.ovr()<72?2:1;
  if(c.k==='final'){ let b=0; v.opts.forEach((o,i)=>{ if(+o.sub.split(' ').pop()>+v.opts[b].sub.split(' ').pop()) b=i }); return b }
  let b=0,bs=-1e9; v.opts.forEach((o,i)=>{ const s=val(o)+Math.random()*1.4; if(s>bs){bs=s;b=i} }); return b;
}
function career(pos,route,seed){
  F.newGame({name:'Test Player',num:12,pos,seed}); let guard=0; const G=F.G;
  while(F.G.step!=='hall'&&guard++<400){ F.G.cards.forEach((c,i)=>{ if(c.pick==null) c.pick=choose(c); if(process.env.PAGE&&!F.waits(c)) F.playOut(i) }); if(F.G.step==='summer') F.G.plan=F.G.mil>45?-1:F.G.p.age<25?1:0; F.advance(); }
  if(guard>=400) throw new Error('stuck at '+F.G.step);
  return F.G;
}
module.exports={career,choose,F};
if(require.main===module){
  const t0=Date.now(), R={};
  for(const pos of only?[only]:F.POSKEYS) for(let i=0;i<N;i++){
    const g=career(pos,'college',(i*7919+pos.charCodeAt(0)*131)|0), h=g.hist.filter(x=>x.lvl==='P'), r=R[pos]??={n:0,draft:0,r1:0,pick:0,yrs:[],start:0,ring:0,rings:0,star:0,ap:0,mvp:0,hall:0,first:0,leg:[],peak:[],earn:[],age:[],short:0,col:0,bank:0,ovr21:[],games:0,fame:[]};
    r.n++; if(g.pick){r.draft++; r.pick+=g.pick; if(g.pick<=32) r.r1++} r.yrs.push(h.length); const st=h.filter(x=>x.role==='Starter').length; if(st>=2) r.start++; r.rings+=g.rings; if(g.rings) r.ring++;
    if(g.aw['All-Star']) r.star++; if(g.aw['All-Pro']) r.ap++; if(g.aw['League MVP']) r.mvp++; if(g.hall.in) r.hall++; if(g.hall.ballot===1) r.first++; r.leg.push(g.leg); r.peak.push(g.peak); r.earn.push(g.earn); r.age.push(g.p.age); if(h.length<=3) r.short++; r.col+=g.colY||g.hist.filter(x=>x.lvl==='C').length; r.bank+=g.bank; r.fame.push(g.fame);
  }
  const q=(a,p)=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor((a.length-1)*p)]}, pc=(a,b)=>(100*a/b).toFixed(0)+'%';
  console.log('bot',bot,'n',N,'ms',Date.now()-t0);
  console.log('pos  drafted  rd1  avgpick  col  yrs(10/50/90)  <=3y  starter2+  ring  rings/car  AllStar AllPro MVP  Hall 1st  leg(50/90)  peak(10/50/90)  retireAge  earn50 earn90  fame50');
  for(const p in R){const r=R[p];console.log(p.padEnd(5),pc(r.draft,r.n).padEnd(8),pc(r.r1,r.n).padEnd(5),(r.pick/r.draft).toFixed(0).padEnd(8),(r.col/r.n).toFixed(1).padEnd(4),[.1,.5,.9].map(x=>q(r.yrs,x)).join('/').padEnd(14),pc(r.short,r.n).padEnd(6),pc(r.start,r.n).padEnd(10),pc(r.ring,r.n).padEnd(6),(r.rings/r.n).toFixed(2).padEnd(9),pc(r.star,r.n).padEnd(7),pc(r.ap,r.n).padEnd(6),pc(r.mvp,r.n).padEnd(5),pc(r.hall,r.n).padEnd(5),pc(r.first,r.n).padEnd(5),[.5,.9].map(x=>q(r.leg,x).toFixed(0)).join('/').padEnd(10),[.1,.5,.9].map(x=>q(r.peak,x).toFixed(0)).join('/').padEnd(14),String(q(r.age,.5)).padEnd(9),q(r.earn,.5).toFixed(0).padEnd(6),q(r.earn,.9).toFixed(0).padEnd(6),(q(r.fame,.5)/1e6).toFixed(2));}
}
