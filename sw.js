/* Kurdo Barbershop service worker: web push + fresh app shell
   cache: kurdo-multishop-20261230 */
const CACHE = "kurdo-multishop-20261230";
self.addEventListener("install",e=>{self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(clients.claim());});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
self.addEventListener("push",e=>{
  let d={title:"Kurdo Barbershop",body:""};
  try{d=Object.assign(d,e.data.json());}catch(err){try{d.body=e.data.text();}catch(_){}}
  e.waitUntil(self.registration.showNotification(d.title,{
    body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",
    vibrate:[120,60,120],data:{url:d.url||"."}
  }));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||".";
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if("focus" in c)return c.focus();}
    return clients.openWindow(url);
  }));
});
