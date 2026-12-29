/* 芒果後台：只負責收「有貨該出了」手機通知，不存任何頁面（不會讓畫面變舊） */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{
  let d={};try{d=e.data?e.data.json():{};}catch(_){d={body:e.data?e.data.text():""};}
  const jobs=[self.registration.showNotification(d.title||"芒果後台",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:"mango-due",renotify:true,data:{url:d.url||"./admin.html?alert=1"}})];
  try{if(self.navigator&&self.navigator.setAppBadge&&typeof d.count==="number"){jobs.push(d.count?self.navigator.setAppBadge(d.count):self.navigator.clearAppBadge());}}catch(_){}
  e.waitUntil(Promise.all(jobs).catch(()=>{}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const url=new URL((e.notification.data&&e.notification.data.url)||"./admin.html?alert=1",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if(c.url.includes("admin.html")&&"focus" in c){c.postMessage("openAlerts");return c.focus();}}
    return self.clients.openWindow(url);
  }));
});
