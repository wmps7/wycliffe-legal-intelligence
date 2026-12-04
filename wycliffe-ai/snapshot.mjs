import {writeFile} from 'node:fs/promises';
import {loadUpdates} from './updates.mjs';

const feed = await loadUpdates();
if (!feed.items.length) throw Error('Both sources are unavailable. Kept the existing snapshot.');
if (!feed.sources.oag || !feed.sources.tanzlii) throw Error('Only one source is available. Kept the complete snapshot.');
await writeFile(new URL('../ask/updates-snapshot.json',import.meta.url),JSON.stringify(feed,null,2)+'\n');
console.log('Recorded ' + feed.items.length + ' source listings.');
