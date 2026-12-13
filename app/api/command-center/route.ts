import {cookies} from 'next/headers';
import {NextResponse} from 'next/server';
import {SESSION_COOKIE,sessionValid} from '@/lib/auth';
import {forceDocMongo,loadDocMongo,mongoMode,mongoPing} from '@/lib/store-mongo';
export const dynamic='force-dynamic';
export const runtime='nodejs';
const KEY='command-center:v1';
const LIMIT=3_500_000;
const headers={'Cache-Control':'private, no-store, max-age=0','X-Robots-Tag':'noindex, nofollow, noarchive, nosnippet'};
function respond(body:unknown,status=200){return NextResponse.json(body,{status,headers});}
async function owner(){return sessionValid((await cookies()).get(SESSION_COOKIE)?.value)}
export async function GET(){
 if(!await owner())return respond({error:'unauthorized'},401);
 if(!mongoMode())return respond({error:'storage unavailable'},503);
 try{const result=await loadDocMongo(KEY);return result ? respond(result.state) : respond({error:'not imported'},404)}catch{return respond({error:'storage unavailable'},503)}
}
export async function POST(req:Request){
 if(!await owner())return respond({error:'unauthorized'},401);
 const origin=req.headers.get('origin');
 if(!origin||origin!==(process.env.SITE_URL||new URL(req.url).origin).replace(/\/$/,''))return respond({error:'foreign origin'},403);
 if(!req.headers.get('content-type')?.startsWith('application/json'))return respond({error:'invalid content type'},415);
 if(!mongoMode()||!await mongoPing())return respond({error:'storage unavailable'},503);
 if(Number(req.headers.get('content-length')||0)>LIMIT)return respond({error:'too large'},413);
 try{
  if(await loadDocMongo(KEY))return respond({error:'already imported'},409);
  const txt=await req.text();if(new TextEncoder().encode(txt).byteLength>LIMIT)return respond({error:'too large'},413);
  if(/[\w.%+-]+@[\w.-]+\.[a-z]{2,}|(?:\+?20[\s.-]*1[0125](?:[\s.-]*\d){8}|\b01[0125](?:[\s.-]*\d){8}\b)|(?:github_pat_|ghp_|mongodb\+srv:\/\/|\/session\/vault\/(?:copy|approve))/i.test(txt))return respond({error:'personal data or credential pattern detected'},422);
  const v=JSON.parse(txt); if(!v||typeof v!=='object'||!v.seed||!v.extra||!v.live||typeof v.constitution?.version!=='string'||!Array.isArray(v.constitution?.blocks)||!v.constitution.blocks.length)return respond({error:'invalid snapshot'},400);
  await forceDocMongo(KEY,{seed:v.seed,extra:v.extra,live:v.live,constitution:v.constitution,source:v.source});
  return respond({ok:true,blocks:v.constitution.blocks.length},201);
 }catch{return respond({error:'could not import snapshot'},400)}
}
