const CACHE_NAME="werewolf-local";

const FILES=[
    "./",
    
    "./manifest.json",
    "./icon.png"
];

self.addEventListener("install",event=>{

    self.skipWaiting();

    event.waitUntil(

        caches.open(CACHE_NAME)
        .then(cache=>cache.addAll(FILES))
    );
});

self.addEventListener("activate",event=>{



    event.waitUntil(

        self.clients.claim().then(()=>caches.keys()).then(keys=>{

            return Promise.all(

                keys.map(key=>{

                    if(key.startsWith("werewolf-") && key!==CACHE_NAME){

                        return caches.delete(key);

                    }

                })

            );

        })

    );
});

self.addEventListener("fetch",event=>{

    event.respondWith(

        caches.open(CACHE_NAME).then(cache=>cache.match(event.request))
        .then(response=>{

            return response||fetch(event.request);

        })

    );
});

self.addEventListener(
    "message",
    event=>{

        if(
            event.data &&
            event.data.type==="SKIP_WAITING"
        ){

            self.skipWaiting();

        }

    }
);
