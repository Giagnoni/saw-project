import { self } from '$app/service-worker';
import { version } from '$app/env';
import { immutable, assets } from '$app/manifest';

self.addEventListener('install', (evt: Event) =>{
    console.log("installazione");

    caches.open("routes")
    .then(cache => {
        console.log("precaching...");
        cache.add("/");
    })
})