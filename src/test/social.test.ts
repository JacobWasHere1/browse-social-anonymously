import { describe, it, expect } from 'vitest';
import { posts, filterPosts, profileLink } from '@/lib/social';
describe('Public browsing',()=>{
 it('filters Instagram without including TikTok posts',()=>{expect(filterPosts(posts,'Instagram','For you','').map(p=>p.id)).toEqual(['sunset','alpine','coast']);});
 it('filters by interest and searches creator names',()=>{expect(filterPosts(posts,'All platforms','Food','daily').map(p=>p.id)).toEqual(['matcha']);});
 it('opens a public profile without requiring an app account',()=>{expect(profileLink('@example','TikTok')).toBe('https://www.tiktok.com/@example/');expect(profileLink('@example','Instagram')).toBe('https://www.instagram.com/example/');});
 it('rejects unsafe and mismatched destinations',()=>{expect(profileLink('javascript:alert(1)','Instagram')).toBeNull();expect(profileLink('https://evil.test/profile','Instagram')).toBeNull();expect(profileLink('https://www.tiktok.com/@example','Instagram')).toBeNull();});
});
