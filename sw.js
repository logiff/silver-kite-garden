self.addEventListener('push', event => {
  event.waitUntil(self.registration.showNotification('Silver Kite Garden', {
    body: 'You have a new message.', tag: 'new-message', data: {url: './'}
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(windows => {
    const existing = windows.find(w => w.url.startsWith(self.registration.scope));
    return existing ? existing.focus() : clients.openWindow(self.registration.scope);
  }));
});