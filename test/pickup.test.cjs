const test=require('node:test');
const assert=require('node:assert/strict');
const pickup=require('../api/pickup');
const {products,availableSlots}=require('../menu');

test('Pickup validates price and time before sending, retries use the same key',async t=>{
 process.env.RESEND_API_KEY='test-only';
 const send=t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>({id:'local-test'})}));
 const id=products.findIndex(p=>p.name.startsWith('XL Familienpizza'));
 const order={customer:'Test',time:availableSlots(false,false)[0],items:[{id,qty:2,options:'Paprika'}],total:4200};
 async function request(body){
  let status;
  const res={setHeader(){},status(code){status=code;return this},json(){}};
  await pickup({method:'POST',headers:{'content-type':'application/json'},body},res);
  return status;
 }
 assert.equal(await request({...order,total:1}),400);
 assert.equal(await request({...order,time:'00:00'}),400);
 assert.equal(send.mock.callCount(),0);
 assert.equal(await request(order),200);
 assert.equal(await request(order),200);
 const [a,b]=send.mock.calls.map(call=>call.arguments[1]);
 assert.match(JSON.parse(a.body).text,/42,00 €/);
 assert.equal(a.headers['Idempotency-Key'],b.headers['Idempotency-Key']);
});
