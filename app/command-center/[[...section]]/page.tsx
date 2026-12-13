import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {CommandClient} from '@/CommandCenter';
import {sessionValid,SESSION_COOKIE} from '@/lib/auth';
export const dynamic='force-dynamic';
export const metadata={title:'مركز القيادة | لوسي 936',robots:{index:false,follow:false,nocache:true}};
export default async function CommandPage({params}:{params:Promise<{section?:string[]}>}){
 if(!await sessionValid((await cookies()).get(SESSION_COOKIE)?.value))redirect('/login');
 const {section}=await params;
 return <CommandClient path={'/'+(section||[]).join('/')} />;
}
