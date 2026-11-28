from pathlib import Path
import xml.etree.ElementTree as ET
import re
root=Path("decoded")
manifest=root/"AndroidManifest.xml"
s=manifest.read_text()
old=ET.fromstring(s).attrib["package"]
new=old+".preview"
# Keep original fully qualified Java class names while isolating application ID.
s=re.sub(r'(android:name=")(\.[^"]+)',lambda m:m[1]+old+m[2],s)
s=s.replace('package="'+old+'"','package="'+new+'"',1)
s=re.sub(r'(android:authorities=")([^"]+)',lambda m:m[1]+m[2].replace(old,new),s)
s=re.sub(r'(<application\b[^>]*?android:label=")[^"]*',r'\g<1>ScuolaGioco Preview',s,count=1)
manifest.write_text(s)
p=root/"assets/index.html"
s=p.read_text()
a=s.index('function fromBank(B,c,l)'); b=s.index('\n/*',a)
s=s[:a]+"""function fromBank(B,c,l){
 const eligible=B.filter(x=>Number.isFinite(x.g)&&x.g<=c&&x.g>=Math.max(0,c-2));
 if(!eligible.length)throw Error('No age-appropriate questions');
 const fresh=eligible.filter(x=>!qSeen().has(qKey(x)));
 const it=pick(fresh.length?fresh:eligible);return Q(it.q,it.a,it.w,{vis:it.vis,visc:it.vis?'emo':''})}
"""+s[b:]
a=s.index('const qKey=q=>');b=s.index('function mapHtml()',a)
s=s[:a]+"""const qKey=q=>[String(q.q||''),String(q.vis||''),String(q.a||'')].map(x=>x.normalize('NFKC').toLowerCase().replace(/\\s+/g,' ').trim()).join('|');
let QSEEN=null;
function qSeen(){if(!QSEEN)QSEEN=new Set(S.qSeen||[]);return QSEEN}
function qMark(q){const k=qKey(q);const a=S.qSeen||(S.qSeen=[]);if(!qSeen().has(k)){a.push(k);QSEEN.add(k);save()}}
function safeLevel(c,l){return Math.max(0,Math.min(c<=1?0:c<=3?1:2,Math.round(Number(l)||0)))}
function genLocal(sid){const rs=qSeen();const l=safeLevel(S.cls,sess&&sess.fl!=null?sess.fl:getLvl(sid));
 for(let tries=0;tries<160;tries++){let q;try{q=SM[sid].g(S.cls,l)}catch(e){continue}
 if(!q||!q.opts||q.opts.length<2||!q.opts.includes(q.a))continue;
 const k=qKey(q);if(rs.has(k)||(sess&&sess.used.has(k)))continue;
 q.sid=sid;return q}return null}
function genQ(){if(sess.list)return sess.list[sess.i];
 const ids=sess.id==='mix'?shuffle(SUBJ.map(s=>s.id)):[sess.id];
 for(const sid of ids){const q=genLocal(sid);if(q){sess.used.add(qKey(q));return q}}return null}
"""+s[b:]
s=s.replace('const q=sess.q=genQ();sess.done=false;',"""const q=sess.q=genQ();if(!q){if(!sess.i){home();return}sess.n=sess.i;return result()}if(sess.kind!=='duel')qMark(q);sess.done=false;""")
s=s.replace("let q=aiReady()?aiTake(sid):null;if(!q||used.has(q.q))q=genLocal(sid);used.add(q.q+(q.vis||''));list.push(q)","let q=genLocal(sid);if(q&&!used.has(qKey(q))){used.add(qKey(q));list.push(q)}")
s=s.replace("start('mix',{list,mult:done?1:2","if(!list.length){home();return}start('mix',{list,mult:done?1:2")
s=s.replace('</head>','<style>.home-v2 .magic-subj{min-height:154px!important;display:flex!important;flex-direction:column!important;align-items:center!important;text-align:center!important;justify-content:center!important;gap:8px!important;border-radius:26px!important;box-shadow:0 6px 0 #d9d0f2,0 12px 24px #44318c18!important}.home-v2 .magic-subj .ic{font-size:clamp(46px,13vw,68px)!important;width:84px!important;height:84px!important;display:grid!important;place-items:center!important;border-radius:26px!important;background:radial-gradient(circle at 30% 20%,#fff,#eee5ff)!important}.home-v2 .subj-copy{flex:none!important;width:100%}.home-v2 .subj-go{display:none}.home-v2 .magic-subj .nm{font-size:18px!important}.quick-icon{font-size:40px!important}.opt{min-height:68px;font-size:clamp(18px,5vw,25px);border-radius:22px}.qcard{border-radius:26px}</style></head>')
p.write_text(s)
