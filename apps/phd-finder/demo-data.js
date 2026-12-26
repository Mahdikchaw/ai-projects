/* Invented openings and an invented applicant. */
{
const on=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10),B='data/users/demo',O=(id,d)=>[B+'/lists/openings/'+id,{kind:'open',docs:['Letter','CV','Transcripts'],...d}];
window.DEMO={db:Object.fromEntries([
O('a',{title:'Doctoral researcher, human oversight of AI agents',uni:'Example University North',city:'Northtown',country:'Germany',prof:'Prof. A. Example',topic:'How people check the work of AI agents.',deadline:on(6),fit:3,type:'Chair position',why:['Your thesis is an experiment on behavior in a work system.'],gaps:['Asks for German B2.'],url:'https://example.org/a'}),
O('b',{title:'PhD position, digital nudges at work',uni:'Example Technical University',city:'Southtown',country:'Austria',topic:'Field experiments with digital hints.',deadline:on(19),fit:3,why:['Same method as your thesis.'],url:'https://example.org/b'}),
O('c',{title:'Research associate, process data quality',uni:'Example Institute',city:'Westtown',country:'Netherlands',topic:'How data entry affects analytics.',deadline:on(40),fit:2,live:true,why:['Your CRM work gives you practical examples.'],url:'https://example.org/c'}),
O('d',{title:'Doctoral researcher, language technology',uni:'Example College',city:'Eastville',country:'Germany',topic:'Evaluation of language models.',fit:1,gerBlock:true,why:['You have built with language models.'],url:'https://example.org/d'}),
[B+'/profile',{topics:'human-AI collaboration, digital nudges',degree:'MSc information systems',master:'Example thesis',cv:'Example background'}]]),
text:()=>'Dear Professor Example,\n\nthis is an invented draft. [Add one sentence on why this group.]'};
}
