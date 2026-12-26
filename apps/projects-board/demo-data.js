/* Invented project states. */
{
const on=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10),now=new Date().toISOString();
const P=(id,d)=>['projects/'+id,{readAt:now,next:[],threads:[],deadlines:[],...d}];
window.DEMO={db:Object.fromEntries([
P('a',{name:'PhD search',status:'idle',summary:'Collects openings and deadlines.',big:{countdownTo:on(6),label:'to the next deadline'},next:[{id:'1',text:'Read the draft letter',short:'Read the letter',waiting:true}],deadlines:[{date:on(6),text:'Application A'},{date:on(19),text:'Application B'}]}),
P('b',{name:'Job search',status:'working',now:'Looking for new jobs',summary:'Refreshes a job list every day.',big:{value:12,label:'new jobs'}}),
P('c',{name:'Deutsch',status:'idle',summary:'Speaking practice.',big:{value:'4',label:'days in a row'}}),
P('d',{name:'Emails',status:'idle',summary:'Finds the emails that matter.',big:{value:3,label:'to read'},next:[{id:'1',text:'Answer the interview invitation',short:'Answer one email',waiting:true}],deadlines:[{date:on(2),text:'Answer due'}]})]
.concat([['meta/board',{checkedAt:now}]]))};
}
