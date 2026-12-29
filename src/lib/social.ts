import photo0 from '@/assets/photo-0.asset.json';
import photo1 from '@/assets/photo-1.asset.json';
import photo2 from '@/assets/photo-2.asset.json';
import photo3 from '@/assets/photo-3.asset.json';
import photo4 from '@/assets/photo-4.asset.json';
import photo5 from '@/assets/photo-5.asset.json';
export type Post = { id: string; name: string; handle: string; platform: string; topic: string; caption: string; image: string; likes: string; duration?: string };
export const posts: Post[] = [
 { id:'sunset', name:'The slow life',handle:'the.slowlife',platform:'Instagram',topic:'Lifestyle',caption:'A little reminder to slow down. 🌴',image:photo0.url,likes:'12.4k' },
 { id:'matcha',name:'Daily little things',handle:'dailylittlethings',platform:'TikTok',topic:'Food',caption:'Your sign to take a matcha break 🍵',image:photo1.url,likes:'8.2k',duration:'0:18' },
 { id:'alpine',name:'Somewhere outside',handle:'somewhereoutside',platform:'Instagram',topic:'Travel',caption:'Places that make you feel small. 🏔️',image:photo2.url,likes:'24.1k' },
 { id:'interior',name:'Spaces & stories',handle:'spacesandstories',platform:'TikTok',topic:'Design',caption:'A quiet corner, a whole new feeling.',image:photo3.url,likes:'6.7k',duration:'0:24' },
 { id:'coast',name:'Postcards from here',handle:'postcardsfromhere',platform:'Instagram',topic:'Travel',caption:'Taking the scenic route, always. ☀️',image:photo4.url,likes:'18.6k' },
 { id:'pasta',name:'Made with love',handle:'madewithlove',platform:'TikTok',topic:'Food',caption:'Simple ingredients. A very good evening.',image:photo5.url,likes:'9.3k',duration:'0:32' },
];
export function filterPosts(items: Post[], platform: string, topic: string, query: string) {
 const q=query.toLowerCase().replace(/^[@#]/,'').trim();
 return items.filter(p => (platform==='All platforms'||p.platform===platform) && (topic==='For you'||p.topic===topic) && (!q||`${p.name} ${p.handle} ${p.caption} ${p.topic}`.toLowerCase().includes(q)));
}
export function profileLink(input: string, platform: string): string | null {
 const text=input.trim();
 const host=platform==='TikTok'?'www.tiktok.com':'www.instagram.com';
 if (/^https?:\/\//i.test(text)) {
  try { const u=new URL(text); if(u.protocol!=='https:' || ![host,host.replace('www.','')].includes(u.hostname) || u.username || u.password) return null; return u.href; } catch {return null;}
 }
 const username=text.replace(/^@/,'');
 if(!/^[a-zA-Z0-9_.]{1,30}$/.test(username)) return null;
 return `https://${host}/${platform==='TikTok'?'@':''}${username}/`;
}
const key='social-incognito-bookmarks';
export const bookmarks = {
 read(): string[] { try {const value:unknown=JSON.parse(localStorage.getItem(key)??'[]'); return Array.isArray(value)?value.filter((v):v is string=>typeof v==='string'):[];}catch{return [];} },
 write(ids: string[]) {try{localStorage.setItem(key,JSON.stringify(ids));return true;}catch{return false;}},
};
