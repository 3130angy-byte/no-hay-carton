window.FORJA_FB_CONFIG = {"apiKey": "AIzaSyALbNXS7_ZnqyoNEVyopSkZJxjG4vMu650", "authDomain": "no-hay-carton.firebaseapp.com", "projectId": "no-hay-carton", "storageBucket": "no-hay-carton.firebasestorage.app", "messagingSenderId": "66136769251", "appId": "1:66136769251:web:8c023c74b7921e64aebbd6"};
window.FORJA_ADMIN = "dcICxUP5n6egm0gRGHOBh4zNdUx2";
// Mesa online de la app instalable: imita window.claude.use('db' | 'user' | 'room') sobre Firebase
// (Firestore + inicio de sesión con Google), para que mesa.js, vivo.js, combate.js y vtt*.js funcionen igual.
// build_pwa.py antepone window.FORJA_FB_CONFIG. Firebase solo se carga al abrir la mesa.
(function () {
  'use strict';
  const CFG = window.FORJA_FB_CONFIG; if (!CFG) return;
  const LIBS = ['lib/firebase-app-compat.js', 'lib/firebase-auth-compat.js', 'lib/firebase-firestore-compat.js'];
  let listo = null, fs = null, auth = null, usuario = null;
  const avisos = new Set();

  const script = src => new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src; s.async = false;
    s.onload = res; s.onerror = () => { s.remove(); rej(new Error('lib')); };
    document.head.appendChild(s);
  });
  function carga() {
    if (!listo) listo = (async () => {
      if (!window.firebase || !window.firebase.firestore) for (const l of LIBS) await script(l);
      const fb = window.firebase;
      if (!fb.apps.length) fb.initializeApp(CFG);
      auth = fb.auth(); fs = fb.firestore();
      try { fs.settings({ ignoreUndefinedProperties: true }); } catch (_) { /* ya configurado */ }
      try { await auth.setPersistence(fb.auth.Auth.Persistence.LOCAL); } catch (_) { /* navegador sin almacenamiento */ }
      try { await auth.getRedirectResult(); } catch (_) { /* no venía de un redireccionamiento */ }
      usuario = await new Promise(r => { const off = auth.onAuthStateChanged(u => { off(); r(u); }); });
      auth.onAuthStateChanged(u => { const antes = usuario && usuario.uid; usuario = u; if ((u && u.uid) !== antes) avisos.forEach(f => { try { f(u); } catch (_) {} }); });
      return true;
    })().catch(e => { listo = null; throw e; });
    return listo;
  }

  // Firestore no admite listas dentro de listas ni undefined dentro de listas: se guardan como { _a: [...] } y null.
  const cod = v => Array.isArray(v) ? v.map(x => (x === undefined ? null : Array.isArray(x) ? { _a: cod(x) } : cod(x)))
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => [k, cod(x)])) : v;
  const dec = v => Array.isArray(v) ? v.map(dec)
    : v && typeof v === 'object' ? (Object.keys(v).length === 1 && Array.isArray(v._a) ? v._a.map(dec) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, dec(x)]))) : v;

  // códigos de error con los nombres que ya entiende la mesa
  const CODIGOS = { 'permission-denied': 'not_granted', 'resource-exhausted': 'resource_exhausted', 'unauthenticated': 'not_granted', 'unavailable': 'unavailable', 'not-found': 'not_found', 'invalid-argument': 'invalid_argument' };
  const err = e => ({ code: CODIGOS[e && e.code] || (e && e.code) || 'error', message: (e && e.message) || '' });
  const falla = e => { throw err(e); };

  const docSnap = s => ({ id: s.id, exists: s.exists, data: () => (s.exists ? dec(s.data()) : undefined), metadata: s.metadata });
  const qSnap = q => ({
    docs: q.docs.map(docSnap), size: q.size, empty: q.empty, metadata: q.metadata,
    docChanges: () => q.docChanges().map(c => ({ type: c.type, doc: docSnap(c.doc), oldIndex: c.oldIndex, newIndex: c.newIndex })),
  });

  // La mesa relee cada pocos segundos salas, jugadores y el canal rápido. Esas lecturas se sirven desde una escucha
  // en tiempo real abierta la primera vez, así Firestore solo cobra lecturas cuando algo cambia.
  const vivas = new Map();
  const cacheable = p => /^(salas|jug|vivo)(\/|$)/.test(p);
  function leeViva(clave, ref, envolver) {
    let v = vivas.get(clave);
    if (!v) {
      v = {}; vivas.set(clave, v);
      v.prom = new Promise((res, rej) => {
        v.off = ref.onSnapshot(s => { v.snap = envolver(s); res(v.snap); }, e => { vivas.delete(clave); rej(err(e)); });
      });
    }
    return v.snap ? Promise.resolve(v.snap) : v.prom;
  }

  function docRef(path) {
    const r = fs.doc(path);
    return {
      id: r.id, path,
      get: () => (cacheable(path) ? leeViva('d:' + path, r, docSnap) : r.get().then(docSnap, falla)),
      set: d => r.set(cod(d)).catch(falla),
      update: d => r.set(cod(d), { merge: true }).catch(falla), // como en Claude: los objetos anidados se mezclan
      delete: () => r.delete().catch(falla),
      onSnapshot: (next, error) => r.onSnapshot(s => next(docSnap(s)), e => { if (error) error(err(e)); }),
      collection: sub => colRef(path + '/' + sub),
    };
  }
  function consulta(cpath, q, filtros) {
    return {
      where: (f, op, v) => consulta(cpath, q.where(f, op, v), filtros.concat([[f, op, v]])),
      orderBy: (f, dir) => consulta(cpath, q.orderBy(f, dir), filtros.concat([['orden', f, dir || 'asc']])),
      limit: n => consulta(cpath, q.limit(n), filtros.concat([['limite', n]])),
      get: () => (cacheable(cpath) ? leeViva('q:' + cpath + JSON.stringify(filtros), q, qSnap) : q.get().then(qSnap, falla)),
      onSnapshot: (next, error) => q.onSnapshot(s => next(qSnap(s)), e => { if (error) error(err(e)); }),
    };
  }
  function colRef(cpath) {
    const c = fs.collection(cpath);
    return Object.assign(consulta(cpath, c, []), {
      path: cpath,
      doc: id => docRef(cpath + '/' + (id || c.doc().id)),
      add: async d => { const r = c.doc(); await r.set(cod(d)).catch(falla); return docRef(cpath + '/' + r.id); },
    });
  }
  const db = { doc: p => docRef(p), collection: p => colRef(p) };
  const user = {
    id: async () => (usuario ? usuario.uid : null),
    me: async () => ({ id: usuario ? usuario.uid : null, name: usuario ? usuario.displayName || '' : '' }),
    can: async () => !!usuario, canEdit: () => false, isOwner: () => false, profiles: async () => ({}),
  };

  window.FORJA_NUBE = {
    // lo mismo que window.claude.use; sin conexión o sin sesión devuelve null
    use: async nombre => {
      try { await carga(); } catch (_) { return null; }
      if (nombre === 'user') return user;
      if (nombre === 'db') return usuario ? db : null;
      return null; // ni room ni downloads: la mesa usa su canal rápido por la base de datos
    },
    // usuario actual (o null); lanza un error si Firebase no se puede cargar (sin conexión)
    sesion: async () => { await carga(); return usuario; },
    entrar: async () => {
      await carga();
      const p = new window.firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
      try { const r = await auth.signInWithPopup(p); usuario = r.user; return true; }
      catch (e) {
        const c = e && e.code;
        if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return false;
        if (c === 'auth/popup-blocked' || c === 'auth/operation-not-supported-in-this-environment') { await auth.signInWithRedirect(p); return false; }
        throw err(e);
      }
    },
    salir: async () => { await carga(); await auth.signOut(); usuario = null; },
    nombre: () => (usuario ? usuario.displayName || usuario.email || '' : ''),
    alCambiar: f => { avisos.add(f); return () => avisos.delete(f); },
  };
})();
