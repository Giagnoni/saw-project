import { self } from '$app/service-worker';
import { version } from '$app/env';
import { immutable, assets } from '$app/manifest';

self.addEventListener('install', (evt: Event) =>{
    console.log("installazione");
})