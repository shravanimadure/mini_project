/* app.js
 - Single shared JS module for TakeMyMock (frontend demo)
 - Stores users, scheduled, inbox, history in localStorage (demo)
 - Exposes TakeMyMock.* API used by pages.
*/

window.TakeMyMock = (function(){
  const LS = {
    users: 'tm_users',
    session: 'tm_user',
    scheduled: 'tm_scheduled',
    inbox: 'tm_inbox',
    history: 'tm_history'
  };

  /* ----- session helpers ----- */
  function getUsers(){ return JSON.parse(localStorage.getItem(LS.users) || '[]'); }
  function setUsers(u){ localStorage.setItem(LS.users, JSON.stringify(u)); }

  const session = {
    set(user){ localStorage.setItem(LS.session, JSON.stringify(user)); },
    get(){ return JSON.parse(localStorage.getItem(LS.session) || 'null'); },
    clear(){ localStorage.removeItem(LS.session); }
  };

  /* ----- auth ----- */
  function signup(name, email, password){
    if(!name || !email || !password) return { ok:false, error:'All fields required' };
    if(password.length < 6) return { ok:false, error:'Password must be at least 6 characters' };
    const users = getUsers();
    if(users.some(u=>u.email === email)) return { ok:false, error:'Email already registered' };
    users.push({ name, email, password });
    setUsers(users);
    session.set({ name, email });
    return { ok:true };
  }

  function login(email, password){
    const users = getUsers();
    const u = users.find(x => x.email === email && x.password === password);
    if(!u) return false;
    session.set({ name: u.name, email: u.email });
    return true;
  }

  /* ----- data (scheduling/inbox/history) ----- */
  function getScheduled(){ return JSON.parse(localStorage.getItem(LS.scheduled) || '[]'); }
  function setScheduled(s){ localStorage.setItem(LS.scheduled, JSON.stringify(s)); }

  function getInbox(){ return JSON.parse(localStorage.getItem(LS.inbox) || '[]'); }
  function setInbox(i){ localStorage.setItem(LS.inbox, JSON.stringify(i)); }

  function getHistory(){ return JSON.parse(localStorage.getItem(LS.history) || '[]'); }
  function setHistory(h){ localStorage.setItem(LS.history, JSON.stringify(h)); }

  function schedule(user, datetime, notes){
    const s = getScheduled();
    const item = { by: user.email, datetime, notes, scheduledAt: new Date().toISOString() };
    s.push(item);
    setScheduled(s);

    // simulate notifying interviewer by adding message to inbox
    const inbox = getInbox();
    inbox.unshift({
      to: 'interviewer@takemymock.local',
      subject: `New mock interview scheduled by ${user.name}`,
      body: `${user.name} (${user.email}) scheduled on ${new Date(datetime).toLocaleString()}\nNotes: ${notes}`,
      sentAt: new Date().toISOString()
    });
    setInbox(inbox);
  }

  function getScheduledBy(email){
    return getScheduled().filter(s => s.by === email).sort((a,b)=> new Date(a.datetime)-new Date(b.datetime));
  }

  function getHistoryBy(email){
    return getHistory().filter(h => h.by === email).sort((a,b)=> new Date(b.datetime)-new Date(a.datetime));
  }

  /* ----- UI helpers ----- */
  function toast(msg, ms=3000){
    const t = document.getElementById('toast');
    if(!t) { alert(msg); return; }
    t.textContent = msg; t.style.display = 'block';
    setTimeout(()=>{ t.style.display = 'none'; }, ms);
  }

  /* expose API */
  return {
    auth: { signup, login },
    session,
    data: { schedule, getScheduledBy, getInbox: getInbox, getHistoryBy },
    ui: { toast }
  };
})();
