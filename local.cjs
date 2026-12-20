const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const pickup=require('./api/pickup');
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2',svg:'image/svg+xml'};
http.createServer(async(req,res)=>{
 const url=req.url.split('?')[0];
 if(url==='/api/pickup'){
  res.status=n=>{res.statusCode=n;return res};
  res.json=obj=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(obj))};
  try{
   let raw='';
   req.setEncoding('utf8');
   for await(const chunk of req){
    raw+=chunk;
    if(raw.length>64000)return res.status(413).json({ok:false});
   }
   req.body=raw?JSON.parse(raw):null;
   return await pickup(req,res);
  }catch{return res.status(400).json({ok:false})}
 }
 const file=url==='/'?'index.html':url.slice(1);
 if(!/^(index\.html|style\.css|(?:app|art|menu)\.js|assets\/[\w-]+\.(?:png|jpg|woff2|svg))$/.test(file)){
  res.writeHead(404);return res.end();
 }
 fs.readFile(path.join(__dirname,file),(err,data)=>{
  if(err){res.writeHead(404);return res.end()}
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()]});res.end(data);
 });
}).listen(Number(process.env.PORT || 3030),'127.0.0.1',function(){
 console.log('Pizza Lounge http://127.0.0.1:'+this.address().port);
});
