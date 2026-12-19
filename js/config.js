// ════════════════════════════════════════════════════════════════
// GlowUpSV · Firebase + estado global de la app
// Proyecto Firebase de GlowUpSV. No reutilizar las claves de pico.
// ════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════
//  FIREBASE INIT
// ═══════════════════════════════════════════════════
const firebaseConfig = {
  apiKey: "AIzaSyAl3JT6DA0FpPFFOyKAcEUF-R_2gWkoC0A",
  authDomain: "glowupsv-d0dc0.firebaseapp.com",
  databaseURL: "",
  projectId: "glowupsv-d0dc0",
  storageBucket: "glowupsv-d0dc0.firebasestorage.app",
  messagingSenderId: "572440993302",
  appId: "1:572440993302:web:799fc4aa19062dfec19f37",
  measurementId: "G-RYFFPLT7L0"
};

const FIREBASE_CONFIGURED = !!(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);

function _emptySnap() {
  return {
    exists: false,
    empty: true,
    size: 0,
    docs: [],
    data: function () { return {}; },
    forEach: function () {}
  };
}

function installFirebaseStub() {
  const noopUnsub = function () {};
  const empty = _emptySnap();
  function docRef() {
    return {
      id: "stub",
      get: async function () { return empty; },
      set: async function () {},
      update: async function () {},
      delete: async function () {},
      onSnapshot: function (cb) {
        setTimeout(function () { try { cb(empty); } catch (_) {} }, 0);
        return noopUnsub;
      },
      collection: colRef
    };
  }
  function colRef() {
    const q = {
      doc: docRef,
      get: async function () { return empty; },
      add: async function () { return { id: "stub" }; },
      where: function () { return q; },
      orderBy: function () { return q; },
      limit: function () { return q; },
      startAfter: function () { return q; },
      onSnapshot: function (cb) {
        setTimeout(function () { try { cb(empty); } catch (_) {} }, 0);
        return noopUnsub;
      }
    };
    return q;
  }
  window.auth = {
    currentUser: null,
    onAuthStateChanged: function (cb) {
      // Esperar a window.load: auth.js corre antes que utils.js (initPageAfterAuth).
      const run = function () { try { cb(null); } catch (e) { console.error(e); } };
      if (document.readyState === "complete") setTimeout(run, 0);
      else window.addEventListener("load", function () { setTimeout(run, 0); });
      return noopUnsub;
    },
    signInWithEmailAndPassword: async function () {
      const err = new Error("Firebase de GlowUpSV aún no está configurado");
      err.code = "auth/not-configured";
      throw err;
    },
    signInWithPopup: async function () {
      const err = new Error("Firebase de GlowUpSV aún no está configurado");
      err.code = "auth/not-configured";
      throw err;
    },
    signOut: async function () {}
  };
  window.db = {
    collection: colRef,
    runTransaction: async function (fn) {
      return fn({
        get: async function () { return empty; },
        update: function () {},
        set: function () {},
        delete: function () {}
      });
    }
  };
  if (typeof firebase !== "undefined") {
    firebase.auth = function () { return window.auth; };
    firebase.auth.GoogleAuthProvider = function () {};
    firebase.firestore = function () { return window.db; };
    firebase.firestore.FieldValue = {
      increment: function (n) { return n; },
      serverTimestamp: function () { return Date.now(); }
    };
    firebase.functions = function () {
      return {
        httpsCallable: function () {
          return async function () {
            throw new Error("Cloud Functions de GlowUpSV aún no están configuradas");
          };
        }
      };
    };
    firebase.app = function () { throw new Error("Firebase no configurado"); };
    firebase.initializeApp = function () { return {}; };
  }
}

if (FIREBASE_CONFIGURED && typeof firebase !== "undefined") {
  firebase.initializeApp(firebaseConfig);
  var auth = firebase.auth();
  var db = firebase.firestore();
} else {
  installFirebaseStub();
  var auth = window.auth;
  var db = window.db;
}

// ═══════════════════════════════════════════════════
//  APP STATE
// ═══════════════════════════════════════════════════
let currentUser      = null;
let isAdmin          = false;
let products         = [];
let stockMap         = {};
let productGroups    = {};
let catalogItems     = [];
// GlowUpSV es solo en línea: todos los pedidos van con envío a domicilio.
const SUCURSAL_KEY   = "glowupsv_entrega_v1";
let selectedSucursal = "domicilio";
try { localStorage.setItem(SUCURSAL_KEY, "domicilio"); } catch (_) {}
let cart             = {};
let orders           = [];
function findLoadedOrder(firestoreId) {
  return adminPaging.active.docs.find(o => o.firestoreId === firestoreId)
      || adminPaging.done.docs.find(o => o.firestoreId === firestoreId)
      || (myOrdersPaging.docs || []).find(o => o.firestoreId === firestoreId)
      || (orders || []).find(o => o.firestoreId === firestoreId)
      || (window._qrScanCache || []).find(o => o.firestoreId === firestoreId);
}
let adminUnsubscribe = null;
let currentCat       = "Todos";
let currentSearch    = "";
let discountMode     = false;
const PRODUCT_DISCOUNTS_LIVE = false;

let allDescuentos       = [];
let userDiscountIds     = [];
let selectedDiscount    = null;
let unsubDescuentos     = null;
let unsubUserDiscount   = null;
let userStampCard       = null;
let unsubStampCard      = null;
const STAMP_REWARD_PCT  = 40;
const STAMP_TARGET      = 8;
const STAMP_MIN_ORDER   = 1;

const PAGE_SIZE            = 10;
let currentPage            = 1;
let currentFiltered        = [];

const PROD_CACHE_KEY  = "glowupsv_prods_v1";
const PROD_SYNC_KEY   = "glowupsv_prods_sync_v1";
const PROD_CACHE_KEY_OLD = "glowupsv_prods_v0";

function readProdCache() {
  try {
    const raw = localStorage.getItem(PROD_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.data)) return null;
    return parsed;
  } catch (_) { return null; }
}

function writeProdCache(data, syncTs) {
  try {
    localStorage.setItem(PROD_CACHE_KEY, JSON.stringify({ data, syncTs: syncTs || 0 }));
  } catch (_) {}
}

function updatedAtToMs(v) {
  if (v == null) return 0;
  if (typeof v === "number") return v;
  if (typeof v.toMillis === "function") return v.toMillis();
  if (typeof v.seconds === "number") return v.seconds * 1000;
  const t = new Date(v).getTime();
  return isNaN(t) ? 0 : t;
}

const STOCK_FIELD = "stock";
const STAT_DOC_CENTRAL = "Central";
const VENTA_SUCURSAL_CENTRAL = "central";

function readProductStock(data) {
  if (!data) return 0;
  if (data.stock === undefined || data.stock === null || data.stock === "") return 0;
  const n = Number(data.stock);
  return isNaN(n) ? 0 : n;
}

function stockWritePatch(delta, FieldValue) {
  const d = Number(delta);
  return {
    [STOCK_FIELD]: FieldValue.increment(isFinite(d) ? d : 0),
    updatedAt: Date.now()
  };
}

function freezeOrderNumber(v) {
  if (typeof v === "number" && isFinite(v)) return v;
  if (typeof v === "string" && String(v).trim() !== "") {
    const n = Number(v);
    if (isFinite(n)) return n;
  }
  return 0;
}

function operativeEntrega(suc) {
  return "domicilio";
}

function currentEntrega() {
  return "domicilio";
}

function persistOperativeEntrega(raw) {
  selectedSucursal = "domicilio";
  try { localStorage.setItem(SUCURSAL_KEY, "domicilio"); } catch (_) {}
  if (typeof updateSucursalBadge === "function") updateSucursalBadge();
  try {
    if (typeof currentUser !== "undefined" && currentUser) {
      const key = "el_profile_" + currentUser.uid;
      const pf = JSON.parse(localStorage.getItem(key) || "{}");
      if (pf.sucursal !== "domicilio") {
        pf.sucursal = "domicilio";
        localStorage.setItem(key, JSON.stringify(pf));
        if (typeof saveProfileToCloud === "function") saveProfileToCloud({ sucursal: "domicilio" });
      }
    }
  } catch (_) {}
  return "domicilio";
}

function stockRestoreUpdates(items) {
  const rows = [];
  const FV = firebase.firestore.FieldValue;
  for (const item of items || []) {
    if (!item || !item.id) continue;
    const qty = Number(item.qty) || 0;
    if (qty <= 0) continue;
    rows.push({ id: item.id, patch: stockWritePatch(qty, FV) });
  }
  return rows;
}

async function restoreStockForOrderItems(items) {
  const byId = {};
  (items || []).forEach(item => {
    if (!item || !item.id) return;
    const qty = Number(item.qty) || 0;
    if (qty <= 0) return;
    if (!byId[item.id]) byId[item.id] = [];
    byId[item.id].push(item);
  });
  const ids = Object.keys(byId);
  for (const id of ids) {
    const ref = db.collection("productos").doc(id);
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists) return;
      const data = snap.data() || {};
      const lines = byId[id];
      const totalQty = lines.reduce((s, it) => s + (Number(it.qty) || 0), 0);
      const cols = Array.isArray(data.groupColors) ? data.groupColors.map(c => Object.assign({}, c)) : [];
      const usesColorStock = cols.some(c => c && c.stock !== undefined && c.stock !== null && c.stock !== "" && isFinite(Number(c.stock)));
      const patch = {
        stock: firebase.firestore.FieldValue.increment(totalQty),
        updatedAt: Date.now()
      };
      if (usesColorStock) {
        lines.forEach(it => {
          const colorId = it.colorId ? String(it.colorId) : "";
          if (!colorId) return;
          const idx = cols.findIndex((c, i) => {
            if (!c) return false;
            const cid = (c.id != null && String(c.id).trim())
              ? String(c.id).trim()
              : ("c" + i + "_" + String(c.label || c.color || "").toLowerCase().replace(/\s+/g, "-"));
            return cid === colorId;
          });
          if (idx < 0) return;
          const cur = Number(cols[idx].stock);
          cols[idx].stock = Math.max(0, (isFinite(cur) ? cur : 0) + (Number(it.qty) || 0));
        });
        patch.groupColors = cols;
      }
      tx.update(ref, patch);
    });
  }
}

function glowupPublicOrigin() {
  try {
    if (location && location.origin && location.origin !== "null") {
      var base = (typeof GLOWUP_BASE === "string" ? GLOWUP_BASE : "/").replace(/\/$/, "");
      return location.origin + base;
    }
  } catch (_) {}
  return "";
}

function backendNotReadyMessage() {
  return "Los pedidos y el inicio de sesión se activarán cuando GlowUpSV tenga su proyecto de Firebase y la API de Wompi.";
}
