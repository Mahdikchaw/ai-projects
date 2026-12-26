/* Invented jobs, companies and an invented applicant. */
{
const on=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10),B='data/users/demo/profile';
const J=(id,title,company,location,mode,fit,x={})=>['jobs/'+id,{title,company,location,mode,fit,url:'https://example.org/'+id,source:'Example board',level:'Junior / entry',posted:on(2),tags:['CRM','Automation'],text:'Invented posting. You keep CRM data clean, build automations and work with sales.',...x}];
window.DEMO={db:Object.fromEntries([
J('a','Junior Automation Analyst','Example Robotics','Berlin','Remote',78),
J('b','CRM Operations Associate','Sample Health','Munich','Hybrid',71),
J('c','Data Quality Specialist','Demo Logistics','Leipzig','On-site',63),
J('d','Business Systems Analyst','Example Energy','Hamburg','Hybrid',55,{germanReq:true}),
['meta/feed',{updated:on(0)}],[B,{name:'Alex Example',contact:'alex@demo.example',cv:'Invented CV',facts:'Invented facts'}],
[B+'/kits/a',{jobId:'a',status:'New',fav:true,kit:{documents:[{name:'CV',required:true,note:''}],answers:[{question:'Why this role?',answer:'I like removing manual steps. [Add one example.]'}],coverLetter:'Invented cover letter.',watchOuts:['The posting does not state a salary.']}}],
[B+'/kits/b',{jobId:'b',status:'Applied'}]])};
}
