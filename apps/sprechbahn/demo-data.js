/* Invented answers in place of the language model. */
{
const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const db={};[1,2,3].forEach(n=>db['data/users/demo/days/'+day(n)]={xp:60,talks:1,lines:4,spoken:30});
window.DEMO={db,json(p){
 if(p.includes('made their three moves'))return{de:'Mach’s|make_it gut,|well bis|until bald!|soon',en:'Take care, see you soon!',goals:[true,true,true],praise:'You asked Murat how he is, and that kept the talk going.',fixes:[{said:'Ich nehme ein Cola',better:'Ich|I nehm|take ’ne|a Cola.|cola',why:'Cola is feminine, and people shorten “eine” to “’ne”.'}]};
 if(p.includes('next move will be'))return p.includes('Say how you are')?{de:'Klar,|sure hier.|here Und,|and wie|how läuft’s|runs_it bei|with dir?|you',en:'Sure, here you go. So, how are things with you?'}:{de:'Mir|to_me geht’s|goes_it gut.|well Macht|makes zwei|two fuffzig.|fifty',en:'I’m good. That’s 2.50.'};
 if(p.includes('What does the German word'))return{en:'(demo meaning)'};
 return{}}};
}
