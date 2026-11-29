// Vercel Node serverless endpoint. API credentials stay server-side.
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 const key=process.env.GEMINI_API_KEY,model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
 if(req.method==='GET')return res.status(200).json({configured:!!key,model});
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!key)return res.status(503).json({error:'GEMINI_API_KEY not configured'});
 if(!/^gemini-[a-z0-9.-]+$/.test(model))return res.status(503).json({error:'Invalid server model'});
 let body;try{body=typeof req.body==='string'?JSON.parse(req.body):req.body;if(!body||!Array.isArray(body.contents)||body.contents.length>15||JSON.stringify(body).length>180000||!Array.isArray(body.tools)||body.tools.length!==1)throw Error('Invalid request');}catch(e){return res.status(400).json({error:'Invalid or oversized request'});}
 let failure={status:502,error:'Gemini transport failed'};
 for(let attempt=1;attempt<=2;attempt++){
  const started=Date.now();
  try{
   const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({...body,generationConfig:{temperature:0.1,maxOutputTokens:4096}}),signal:AbortSignal.timeout(22000)});
   if(r.ok){const data=await r.json();console.info('Gemini success',{model,attempt,ms:Date.now()-started});return res.status(200).json(data);}
   failure={status:r.status,error:'Gemini upstream HTTP '+r.status};
   console.warn('Gemini upstream failure',{model,attempt,status:r.status,ms:Date.now()-started});
   if(![500,502,503,504].includes(r.status))break;
  }catch(e){const timeout=['TimeoutError','AbortError'].includes(e.name);failure={status:502,error:timeout?'Gemini request timed out':'Gemini transport failed'};console.warn('Gemini transport failure',{model,attempt,kind:e.name,ms:Date.now()-started});}
  if(attempt===1)await new Promise(resolve=>setTimeout(resolve,800));
 }
 return res.status(failure.status).json({error:failure.error});
};
