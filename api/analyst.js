// Vercel Node serverless endpoint. No secret is sent to the browser.
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method==='GET')return res.status(200).json({configured:!!process.env.GEMINI_API_KEY});
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const key=process.env.GEMINI_API_KEY;if(!key)return res.status(503).json({error:'GEMINI_API_KEY not configured'});
 let body;try{body=typeof req.body==='string'?JSON.parse(req.body):req.body;if(!body||!Array.isArray(body.contents)||body.contents.length>15||JSON.stringify(body).length>180000)throw Error('Invalid request');if(!Array.isArray(body.tools)||body.tools.length!==1)throw Error('Missing tools');}catch(e){return res.status(400).json({error:'Invalid or oversized request'});}
 // Only fixed Gemini endpoint/model; no arbitrary URLs or caller-supplied credentials.
 const model=process.env.GEMINI_MODEL||'gemini-2.5-flash';if(!/^gemini-[a-z0-9.-]+$/.test(model))return res.status(503).json({error:'Invalid server model'});
 try{let r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({...body,generationConfig:{temperature:0.1,maxOutputTokens:1800}}),signal:AbortSignal.timeout(25000)});if(!r.ok)return res.status(r.status).json({error:'Gemini upstream HTTP '+r.status});return res.status(200).json(await r.json());}catch(e){return res.status(502).json({error:'Gemini request failed or timed out'});}
};
