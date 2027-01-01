const json=(obj,status=200)=>Response.json(obj,{status,headers:{'Cache-Control':'no-store'}})
export async function onRequest({request,env}){
   try{
    if(request.method==='GET'){
     return json(await env.DB.prepare('SELECT count(*) AS total FROM passes').first())
    }
    if(request.method!=='POST')return json({},405)
    if(request.headers.get('Sec-Fetch-Site')==='cross-site')return json({},403)
    if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({},415)
    const key=(await request.json().catch(()=>null))?.visitor
    if(typeof key!=='string'||!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(key))return json({},400)
    const [,result]=await env.DB.batch([
     env.DB.prepare('INSERT INTO passes(visitor) VALUES (?) ON CONFLICT(visitor) DO NOTHING').bind(key),
     env.DB.prepare('SELECT id, (SELECT count(*) FROM passes) AS total FROM passes WHERE visitor=?').bind(key)
    ])
    return json(result.results[0])
   }catch{return json({error:'Counter unavailable'},503)}
}
