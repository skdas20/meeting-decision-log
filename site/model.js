function clean(s){return s.trim().replace(/\r?\n/g,' ').replace(/[\\`*_{}\[\]()#+.!<>]/g,'\\$&');}
function validDate(value){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const date=new Date(value+'T00:00:00Z');
 return Number.isFinite(date.valueOf()) && date.toISOString().slice(0,10)===value;
}
export function analyze([title,text]){
 const decisions=[],actions=[];
 for(const [i,line] of text.split(/\r?\n/).entries()){
  if(!line.trim())continue;
  const parts=line.split('|').map((s)=>s.trim());
  if(parts[0]==='Decision' && parts.length===2 && parts[1]) decisions.push('- '+clean(parts[1]));
  else if(parts[0]==='Action' && parts.length===4 && parts[1] && validDate(parts[2]) && parts[3]) actions.push(`- ${clean(parts[3])} · Owner: ${clean(parts[1])} · Due: ${parts[2]}`);
  else throw new Error(`Line ${i+1}: use a decision or an action with a valid date and owner.`);
 }
 if(!decisions.length&&!actions.length) throw new Error('Add at least one note.');
 return [`# ${clean(title)||'Meeting handoff'}`,'','## Decisions','',...(decisions.length?decisions:['None recorded.']),'','## Actions','',...(actions.length?actions:['None recorded.']),''].join('\n');
}
