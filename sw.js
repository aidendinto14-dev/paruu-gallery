/* Paruu & Ponnu notification worker */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let text='Puthiya message 💗';try{text=e.data.text()||text}catch(x){}
  e.waitUntil(self.registration.showNotification('Paruu 💗',{body:text,icon:'icon.png'}))});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    const w=l.find(c=>c.url.includes('us.html'));return w?w.focus():self.clients.openWindow('us.html')}))});
