// Refreshes src/videos.json from YouTube's public channel feeds (no key, no login).
// A feed holds the 15 newest uploads. If a feed fails, that channel keeps its saved list.
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../src/videos.json', import.meta.url);
const data = JSON.parse(readFileSync(file, 'utf8'));

// Older uploads on these channels belong to earlier projects.
const since = { upscprepindia: '2026-12-21', stubbornlittlefort: '2026-12-26' };

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const clean = (s) => decode(s).replace(/#\S+/g, '').replace(/\s*[\u2013\u2014]\s*/g, ', ').replace(/\s+/g, ' ').trim();

// YouTube's feed sometimes refuses build servers, so try both addresses a few times
async function feed(id) {
  const urls = [`channel_id=${id}`, `playlist_id=UUSH${id.slice(2)}`];
  let status;
  for (let i = 0; i < 6; i++) {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?${urls[i % 2]}`, { signal: AbortSignal.timeout(20000) });
    if (res.ok) return res.text();
    status = res.status;
    await new Promise((done) => setTimeout(done, 3000 * (i + 1)));
  }
  throw new Error(`HTTP ${status}`);
}

for (const channel of data) {
  try {
    const videos = (await feed(channel.id)).split('<entry>').slice(1)
      .filter((e) => e.includes('youtube.com/shorts/'))
      .map((e) => ({
        id: e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1],
        title: clean(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''),
        published: e.match(/<published>([^<]+)<\/published>/)?.[1],
        views: Number(e.match(/<media:statistics views="(\d+)"/)?.[1] ?? 0),
      }))
      .filter((v) => v.id && v.title && v.published >= (since[channel.slug] ?? ''));
    if (videos.length) channel.videos = videos;
    console.log(`${channel.name}: ${videos.length}`);
  } catch (error) {
    console.warn(`${channel.name}: kept saved list (${error.message})`);
  }
}

// lifetime totals, plus the current name and photo, so a channel rename flows through
async function profile(channel) {
  try {
    const res = await fetch(`https://www.youtube.com/channel/${channel.id}/about`, { headers: { 'user-agent': 'Mozilla/5.0', 'accept-language': 'en-US,en', cookie: 'SOCS=CAI' }, signal: AbortSignal.timeout(20000) });
    const page = await res.text();
    const count = (key, word) => page.match(new RegExp(`"${key}":"([\\d,]+) ${word}s?"`))?.[1]?.replace(/,/g, '');
    const name = page.match(/<meta property="og:title" content="([^"]+)"/)?.[1];
    const avatar = page.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    const views = count('viewCountText', 'view');
    const total = count('videoCountText', 'video');
    if (name) channel.name = decode(name);
    if (avatar) channel.avatar = avatar.replace(/=s\d+/, '=s176');
    // never go below what the feed alone shows
    const feedViews = channel.videos.reduce((n, v) => n + (v.views ?? 0), 0);
    channel.totalViews = Math.max(Number(views ?? channel.totalViews ?? 0), feedViews);
    channel.totalVideos = Math.max(Number(total ?? channel.totalVideos ?? 0), channel.videos.length);
    console.log(`${channel.name}: ${channel.totalVideos} videos, ${channel.totalViews} views`);
  } catch (error) {
    console.warn(`${channel.name}: kept saved totals (${error.message})`);
  }
}
for (const channel of data) {
  channel.url = `https://www.youtube.com/channel/${channel.id}`;
  await profile(channel);
}

// counted in the studio's channel totals only, so it stays out of videos.json
const extra = new URL('../src/studio/sprouting.json', import.meta.url);
const sprouting = JSON.parse(readFileSync(extra, 'utf8'));
await profile(sprouting);
delete sprouting.avatar;
delete sprouting.url;
writeFileSync(extra, JSON.stringify(sprouting) + '\n');

writeFileSync(file, JSON.stringify(data, null, 1) + '\n');
