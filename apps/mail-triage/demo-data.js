/* Invented emails. The rules in index.html run on them as they would on search results from Gmail. */
{
const t=h=>new Date(Date.now()-h*36e5),m=(id,sender,name,subject,snippet,h)=>({id,messageCount:/^Re:/.test(subject)?3:1,messages:[{id:id+'m',sender,subject,snippet,date:t(h).toISOString(),labelIds:['INBOX'],toRecipients:['me@demo.example'],addressDisplayNames:[{emailAddress:sender,displayName:name}]}]});
const all=[
m('1','exams@university.example','Examination Office','Your thesis registration','Your registration has been received.',3),
m('2','anna@company.example','Anna Example','Invitation to an interview','We would like to schedule a call next week.',5),
m('3','noreply@company2.example','Careers','Thank you for applying','Unfortunately we will not move forward.',6),
m('4','ben@studio.example','Ben Example','Re: Question about your project','Thanks, that helps. Can you send the file?',9),
m('5','newsletter@shop.example','Shop','Big sale','Everything must go.',1)];
window.DEMO={since:t(48).toISOString(),fixed:[{id:'f1',g:'study',d:+t(60),tag:'Do this first',first:1,t:'Confirm your enrolment',s:'The office asked for one form by Friday.',ic:'shield'}],
tool:(s,n,a)=>({threads:a.query.includes('university.example')?[all[0]]:a.query.includes('interview')?[all[1],all[2],all[4]]:[all[3]]})};
}
