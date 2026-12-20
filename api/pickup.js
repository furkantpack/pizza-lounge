const {createHash}=require('node:crypto');
const {products,toppings,availableSlots}=require('../menu.js');
const euro=c=>(c/100).toFixed(2).replace('.',',')+' €';
function pricedLine({id,qty,options}){
 const p=products[id];
 if(!Number.isInteger(id)||!p||!Number.isInteger(qty)||qty<1||qty>99||typeof options!=='string')throw Error();
 let price=p.price;
 if(p.category===3){
  const extras=toppings.filter(t=>options.split(', ').includes(t.name));
  if(extras.map(t=>t.name).join(', ')!==options)throw Error();
  for(const t of extras)price+=t.price;
 }else{
  const variants=p.choices.reduce((list,[label,...values])=>list.flatMap(prefix=>values.map(v=>[prefix,v].filter(Boolean).join(', '))),['']);
  if(!variants.includes(options))throw Error();
 }
 const info=[p.category>=9?p.description:'',options].filter(Boolean).join(' · ');
 return {p,sum:price*qty,text:qty+' × '+p.name+' — '+euro(price*qty)+(info?'\n    '+info:'')};
}
function orderText({customer,time,items,total}){
 if(typeof customer!=='string'||!customer.trim()||customer.length>100||/[\x00-\x1f\x7f]/.test(customer)||!Array.isArray(items)||!items.length||items.length>150)throw Error();
 const lines=items.map(pricedLine);
 const slots=availableSlots(lines.some(l=>l.p.category===0),lines.some(l=>l.p.special));
 if(!slots.includes(time)||lines.reduce((s,l)=>s+l.sum,0)!==total)throw Error();
 return ['Pizza Lounge Zentrum · Abholung','Name: '+customer.trim(),'Abholzeit: '+time,'',...lines.map(l=>l.text),'','Gesamt: '+euro(total)].join('\n');
}
const requests=new Map();
module.exports=async function pickup(req,res){
 res.setHeader('Cache-Control','no-store');
 const fail=status=>res.status(status).json({ok:false});
 if(req.method!=='POST')return fail(405);
 if(req.headers['content-type']?.split(';')[0]!=='application/json')return fail(415);
 if(req.headers.origin&&!['https://'+req.headers.host,'http://'+req.headers.host].includes(req.headers.origin))return fail(403);
 if(!process.env.RESEND_API_KEY)return fail(503);
 const ip=req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress;
 const now=Date.now();
 for(const [key,v] of requests)if(v.until<now)requests.delete(key);
 const limit=requests.get(ip)||{until:now+60000,count:0};
 requests.set(ip,limit);
 if(++limit.count>10)return fail(429);
 let text;
 try{text=orderText(req.body)}catch{return fail(400)}
 const key=createHash('sha256').update(text).digest('hex');
 try{
  const response=await fetch('https://api.resend.com/emails',{
   method:'POST',signal:AbortSignal.timeout(9000),
   headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'pickup-'+key},
   body:JSON.stringify({from:'Pizza Lounge <onboarding@resend.dev>',to:'pizzaerkelenz@gmail.com',subject:'Abholung Zentrum · '+req.body.time+' · #'+key.slice(0,8),text})
  });
  if(!response.ok||!(await response.json()).id)return fail(502);
  return res.status(200).json({ok:true});
 }catch{return fail(502)}
};
