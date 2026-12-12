import { self } from '$app/service-worker';
import { version } from '$app/env';
import { immutable, assets } from '$app/manifest';
import { resolve } from '$app/paths';

const CACHE = `cache-${version}`;

const ASSETS: string[] = [
	...immutable.map((asset) => resolve(asset.path)),
	...assets.map((asset) => resolve(asset.path))
];

self.addEventListener('install', (evt: ExtendableEvent) =>{
    console.log("installazione");

    async function addFilesToCache() {
		const cache = await caches.open(CACHE);
		await cache.addAll(ASSETS);
	}

	evt.waitUntil(addFilesToCache());
})

self.addEventListener('activate', (event) => {
	async function deleteOldCaches() {
		for (const key of await caches.keys()) {
			if (key !== CACHE) await caches.delete(key);
		}
	}

	event.waitUntil(deleteOldCaches());
})

self.addEventListener('fetch', (event) => {
	if (event.request.method !== 'GET') return;

	async function respond() {
		const url = new URL(event.request.url);
		const cache = await caches.open(CACHE);

		if (ASSETS.includes(url.pathname)) {
            const response = await cache.match(url.pathname);
            
			if (response) {
                console.log("Risorsa da cache");
				return response;
			}
		}

		try {
			const response = await fetch(event.request);

			if (response.status === 200 && !response.headers.get('cache-control')?.includes('no-store')) {
				void cache.put(event.request, response.clone());
			}

            console.log("Risorsa dalla rete");
			return response;
		} catch (error) {
			const response = await cache.match(event.request);

			if (response) {
                console.log("Fallback a cash");
				return response;
			}

			throw error;
		}
	}

	event.respondWith(respond());
});