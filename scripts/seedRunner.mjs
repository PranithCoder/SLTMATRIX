// <define:import.meta.env>
var define_import_meta_env_default = { VITE_FIREBASE_API_KEY: "AIzaSyBP7FFQfTrxh8RZeEibD9kLbXqMBqXx4I4", VITE_FIREBASE_AUTH_DOMAIN: "sltmatrix.firebaseapp.com", VITE_FIREBASE_PROJECT_ID: "sltmatrix", VITE_FIREBASE_STORAGE_BUCKET: "sltmatrix.firebasestorage.app", VITE_FIREBASE_MESSAGING_SENDER_ID: "742298639929", VITE_FIREBASE_APP_ID: "1:742298639929:web:c352d1f718cebd22a677e8", VITE_FIREBASE_MEASUREMENT_ID: "G-VWYEPTYV1R" };

// scripts/seedRunner.ts
import { initializeApp as initializeApp2 } from "firebase/app";
import { initializeFirestore as initializeFirestore2, writeBatch as writeBatch2, doc as doc3 } from "firebase/firestore";

// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  initializeFirestore,
  collection,
  getDocs,
  addDoc,
  doc,
  setDoc,
  getDoc,
  deleteDoc
} from "firebase/firestore";
var firebaseConfig = {
  apiKey: define_import_meta_env_default.VITE_FIREBASE_API_KEY || "AIzaSyBP7FFQfTrxh8RZeEibD9kLbXqMBqXx4I4",
  authDomain: define_import_meta_env_default.VITE_FIREBASE_AUTH_DOMAIN || "sltmatrix.firebaseapp.com",
  projectId: define_import_meta_env_default.VITE_FIREBASE_PROJECT_ID || "sltmatrix",
  storageBucket: define_import_meta_env_default.VITE_FIREBASE_STORAGE_BUCKET || "sltmatrix.firebasestorage.app",
  messagingSenderId: define_import_meta_env_default.VITE_FIREBASE_MESSAGING_SENDER_ID || "742298639929",
  appId: define_import_meta_env_default.VITE_FIREBASE_APP_ID || "1:742298639929:web:c352d1f718cebd22a677e8",
  measurementId: define_import_meta_env_default.VITE_FIREBASE_MEASUREMENT_ID || "G-VWYEPTYV1R"
};
var app = initializeApp(firebaseConfig);
var analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
var db = initializeFirestore(app, {
  ignoreUndefinedProperties: true
});

// src/services/firestoreService.ts
import {
  collection as collection2,
  doc as doc2,
  setDoc as setDoc2,
  getDocs as getDocs2,
  writeBatch,
  deleteDoc as deleteDoc2,
  onSnapshot
} from "firebase/firestore";
var COLLECTIONS = {
  INVENTORY: "inventory",
  LEDGER: "ledger",
  CUSTOMER_ISSUANCES: "customerIssuances",
  TRANSFERS: "transfers",
  USERS: "users"
};
var BATCH_SIZE = 400;
var cleanDoc = (obj) => JSON.parse(JSON.stringify(obj));
var pushInventoryToFirestore = async (items) => {
  if (!items || items.length === 0) return;
  for (let i = 0; i < items.length; i += BATCH_SIZE) {
    const chunk = items.slice(i, i + BATCH_SIZE);
    const batch = writeBatch(db);
    for (const item of chunk) {
      const docRef = doc2(db, COLLECTIONS.INVENTORY, item.id);
      batch.set(docRef, cleanDoc(item));
    }
    await batch.commit();
  }
  console.log(`[Firestore] Pushed ${items.length} inventory items.`);
};
var pushLedgerToFirestore = async (transactions) => {
  if (!transactions || transactions.length === 0) return;
  for (let i = 0; i < transactions.length; i += BATCH_SIZE) {
    const chunk = transactions.slice(i, i + BATCH_SIZE);
    const batch = writeBatch(db);
    for (const tx of chunk) {
      const docRef = doc2(db, COLLECTIONS.LEDGER, tx.id);
      batch.set(docRef, cleanDoc(tx));
    }
    await batch.commit();
  }
  console.log(`[Firestore] Pushed ${transactions.length} ledger transactions.`);
};
var pushIssuancesToFirestore = async (issuances) => {
  if (!issuances || issuances.length === 0) return;
  for (let i = 0; i < issuances.length; i += BATCH_SIZE) {
    const chunk = issuances.slice(i, i + BATCH_SIZE);
    const batch = writeBatch(db);
    for (const iss of chunk) {
      const docRef = doc2(db, COLLECTIONS.CUSTOMER_ISSUANCES, iss.id);
      batch.set(docRef, cleanDoc(iss));
    }
    await batch.commit();
  }
  console.log(`[Firestore] Pushed ${issuances.length} customer issuances.`);
};
var pushTransfersToFirestore = async (transfers) => {
  if (!transfers || transfers.length === 0) return;
  for (let i = 0; i < transfers.length; i += BATCH_SIZE) {
    const chunk = transfers.slice(i, i + BATCH_SIZE);
    const batch = writeBatch(db);
    for (const t of chunk) {
      const docRef = doc2(db, COLLECTIONS.TRANSFERS, t.id);
      batch.set(docRef, cleanDoc(t));
    }
    await batch.commit();
  }
  console.log(`[Firestore] Pushed ${transfers.length} stock transfers.`);
};
var pushUsersToFirestore = async (users) => {
  if (!users || users.length === 0) return;
  for (let i = 0; i < users.length; i += BATCH_SIZE) {
    const chunk = users.slice(i, i + BATCH_SIZE);
    const batch = writeBatch(db);
    for (const u of chunk) {
      const docRef = doc2(db, COLLECTIONS.USERS, u.id);
      batch.set(docRef, cleanDoc(u), { merge: true });
    }
    await batch.commit();
  }
};
var pushSingleUser = async (user) => {
  const docRef = doc2(db, COLLECTIONS.USERS, user.id);
  await setDoc2(docRef, cleanDoc(user), { merge: true });
};
var deleteSingleUser = async (id) => {
  const docRef = doc2(db, COLLECTIONS.USERS, id);
  await deleteDoc2(docRef);
};
var fetchUsersFromFirestore = async () => {
  const snapshot = await getDocs2(collection2(db, COLLECTIONS.USERS));
  return snapshot.docs.map((d) => ({ ...d.data(), id: d.id }));
};

// src/services/storage.ts
var STORAGE_KEYS = {
  INVENTORY: "slt_matrix_inventory_v5",
  LEDGER: "slt_matrix_ledger_v5",
  OFFLINE_QUEUE: "slt_matrix_offline_queue_v1",
  ACTIVE_USER: "slt_matrix_active_user_v1",
  IS_OFFLINE_SIMULATED: "slt_matrix_offline_simulated",
  HIGH_CONTRAST: "slt_matrix_high_contrast",
  CUSTOMER_ISSUANCES: "slt_matrix_customer_issuances_v2",
  TRANSFERS: "slt_matrix_transfers_v3",
  AUTH_SESSION: "slt_matrix_auth_session_v1",
  USERS: "slt_matrix_users_prod_v1",
  SYSTEM_ALERTS: "slt_matrix_alerts_v1"
};
var INITIAL_USERS = [
  {
    id: "USR-KANISHKA",
    name: "Mr. Kanishka",
    email: "kanishka@slt.lk",
    password: "kanishka@123",
    role: "ADMIN_IBT",
    title: "IBT Lead & Infrastructure Supervisor",
    branch: "SLT-MOBITEL Colombo HQ / Regional Ops",
    isOnline: true,
    lastActive: "Just now",
    createdDate: "2025-01-01"
  }
];
var INITIAL_INVENTORY = [];
var INITIAL_LEDGER = [];
var INITIAL_CUSTOMER_ISSUANCES = [];
var INITIAL_TRANSFERS = [];
var StorageService = class {
  constructor() {
    this.runCleanSlateMigration();
  }
  runCleanSlateMigration() {
    if (typeof window === "undefined") return;
    const PURGE_KEY = "SLT_PURGE_DATABASE_RESET_2026_V1";
    if (!localStorage.getItem(PURGE_KEY)) {
      localStorage.setItem(PURGE_KEY, "true");
      localStorage.removeItem("slt_matrix_inventory_v4");
      localStorage.removeItem("slt_matrix_ledger_v4");
      localStorage.removeItem("slt_matrix_customer_issuances_v1");
      localStorage.removeItem("slt_matrix_transfers_v2");
      localStorage.removeItem("slt_matrix_offline_queue_v1");
      localStorage.removeItem("SLT_PURGE_TEST_DATA_2026_PROD_CLEAN_V2");
      localStorage.removeItem("SLT_CLEAN_SLATE_PROD_OCT2026_FINAL");
      localStorage.removeItem("SLT_PURGE_DUMMY_SERIALS_2026_V1");
      localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.LEDGER, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.CUSTOMER_ISSUANCES, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.SYSTEM_ALERTS, JSON.stringify([]));
      localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify([]));
    }
  }
  isOffline() {
    if (typeof window === "undefined") return false;
    const simulated = localStorage.getItem(STORAGE_KEYS.IS_OFFLINE_SIMULATED) === "true";
    return simulated || !navigator.onLine;
  }
  setSimulatedOffline(value) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.IS_OFFLINE_SIMULATED, String(value));
  }
  getHighContrast() {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(STORAGE_KEYS.HIGH_CONTRAST) === "true";
  }
  setHighContrast(value) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.HIGH_CONTRAST, String(value));
  }
  getActiveUser() {
    if (typeof window === "undefined") return INITIAL_USERS[0];
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
      }
    }
    return INITIAL_USERS[0];
  }
  setActiveUser(user) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(user));
  }
  getUsers() {
    if (typeof window === "undefined") return INITIAL_USERS;
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!saved) {
      this.saveUsers(INITIAL_USERS);
      return INITIAL_USERS;
    }
    try {
      const users = JSON.parse(saved);
      if (!users.some((u) => u.role === "ADMIN_IBT")) {
        const merged = [INITIAL_USERS[0], ...users.filter((u) => u.id !== "USR-KANISHKA")];
        this.saveUsers(merged);
        return merged;
      }
      return users;
    } catch {
      return INITIAL_USERS;
    }
  }
  saveUsers(users) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    pushUsersToFirestore(users).catch(
      (err) => console.warn("[Firestore] Users sync failed:", err)
    );
  }
  addUser(user) {
    const users = this.getUsers();
    const id = `USR-${Date.now().toString(36).toUpperCase()}`;
    const newUser = {
      ...user,
      id,
      isOnline: false,
      lastActive: "Never",
      createdDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    };
    users.push(newUser);
    this.saveUsers(users);
    pushSingleUser(newUser).catch(
      (err) => console.warn("[Firestore] pushSingleUser failed:", err)
    );
    return newUser;
  }
  updateUser(updated) {
    const users = this.getUsers().map((u) => u.id === updated.id ? updated : u);
    this.saveUsers(users);
    pushSingleUser(updated).catch(
      (err) => console.warn("[Firestore] pushSingleUser failed:", err)
    );
    const active = this.getActiveUser();
    if (active.id === updated.id) {
      this.setActiveUser(updated);
    }
  }
  deleteUser(id) {
    const users = this.getUsers();
    const target = users.find((u) => u.id === id);
    if (target?.role === "ADMIN_IBT" || target?.id === "USR-KANISHKA") {
      return false;
    }
    const filtered = users.filter((u) => u.id !== id);
    this.saveUsers(filtered);
    deleteSingleUser(id).catch(
      (err) => console.warn("[Firestore] deleteSingleUser failed:", err)
    );
    return true;
  }
  /**
   * Real-Time Stream Inbound Setters (Updates local cache without re-triggering outgoing pushes)
   */
  setLiveInventory(items) {
    if (typeof window === "undefined" || !items || items.length === 0) return;
    localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(items));
  }
  setLiveLedger(txs) {
    if (typeof window === "undefined" || !txs) return;
    localStorage.setItem(STORAGE_KEYS.LEDGER, JSON.stringify(txs));
  }
  setLiveUsers(users) {
    if (typeof window === "undefined" || !users || users.length === 0) return;
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }
  setLiveCustomerIssuances(issuances) {
    if (typeof window === "undefined" || !issuances) return;
    localStorage.setItem(STORAGE_KEYS.CUSTOMER_ISSUANCES, JSON.stringify(issuances));
  }
  setLiveTransfers(transfers) {
    if (typeof window === "undefined" || !transfers) return;
    localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify(transfers));
  }
  setUserOnlineStatus(userId, isOnline) {
    const users = this.getUsers().map((u) => {
      if (u.id === userId) {
        return {
          ...u,
          isOnline,
          lastActive: isOnline ? "Just now" : (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };
      }
      return u;
    });
    this.saveUsers(users);
    const active = this.getActiveUser();
    if (active.id === userId) {
      this.setActiveUser({
        ...active,
        isOnline,
        lastActive: isOnline ? "Just now" : (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
    }
  }
  getInventory() {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem(STORAGE_KEYS.INVENTORY);
    if (!saved) {
      this.saveInventory([]);
      return [];
    }
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  }
  updateItemStockStages(itemId, stages) {
    const items = this.getInventory();
    const idx = items.findIndex((i) => i.id === itemId);
    if (idx >= 0) {
      items[idx] = {
        ...items[idx],
        ...stages,
        lastUpdated: (/* @__PURE__ */ new Date()).toISOString().slice(0, 16).replace("T", " ")
      };
      this.saveInventory(items);
    }
    return items;
  }
  saveInventory(items) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(items));
    pushInventoryToFirestore(items).catch(
      (err) => console.warn("[Firestore] Inventory sync failed:", err)
    );
  }
  getLedger() {
    if (typeof window === "undefined") return INITIAL_LEDGER;
    const saved = localStorage.getItem(STORAGE_KEYS.LEDGER);
    if (!saved) {
      this.saveLedger(INITIAL_LEDGER);
      return INITIAL_LEDGER;
    }
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_LEDGER;
    }
  }
  saveLedger(txs) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.LEDGER, JSON.stringify(txs));
    pushLedgerToFirestore(txs).catch(
      (err) => console.warn("[Firestore] Ledger sync failed:", err)
    );
  }
  getOfflineQueue() {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  }
  saveOfflineQueue(queue) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify(queue));
  }
  /**
   * Commit a transaction:
   * 1. Updates inventory counts and serials
   * 2. Adds transaction to ledger or offline queue
   */
  executeTransaction(txData) {
    const isOffline = this.isOffline();
    const syncStatus = isOffline ? "QUEUED_OFFLINE" : "SYNCED";
    const now = /* @__PURE__ */ new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const timePart = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const datePart = txData.entryDate || `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const timestamp = `${datePart} ${timePart}`;
    const tx = {
      ...txData,
      id: `TX-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
      timestamp,
      syncStatus
    };
    const inventory = this.getInventory();
    const itemIndex = inventory.findIndex(
      (item) => item.materialCode.toUpperCase() === tx.materialCode.toUpperCase() && item.subCategory === tx.subCategory
    );
    if (itemIndex >= 0) {
      const item = { ...inventory[itemIndex] };
      item.quantity = Math.max(0, item.quantity + tx.quantityDelta);
      item.lastUpdated = timestamp.slice(0, 16);
      const incomingSerials = tx.serialNumbers && tx.serialNumbers.length > 0 ? tx.serialNumbers : tx.serialNumber && !tx.serialNumber.includes("Devices (Batch Intake)") ? [tx.serialNumber] : [];
      if (incomingSerials.length > 0 || item.isSerialized) {
        if (incomingSerials.length > 0) {
          item.isSerialized = true;
        }
        const serials = item.serialNumbers ? [...item.serialNumbers] : [];
        if (tx.quantityDelta < 0) {
          incomingSerials.forEach((sn) => {
            const sIdx = serials.indexOf(sn);
            if (sIdx >= 0) serials.splice(sIdx, 1);
          });
        } else if (tx.quantityDelta > 0) {
          incomingSerials.forEach((sn) => {
            if (!serials.includes(sn)) {
              serials.push(sn);
            }
          });
        }
        item.serialNumbers = serials;
      }
      inventory[itemIndex] = item;
    } else if (tx.quantityDelta > 0) {
      const newItem = {
        id: `item-${Date.now()}`,
        materialCode: tx.materialCode.toUpperCase(),
        description: tx.materialDescription || tx.materialCode,
        subCategory: tx.subCategory,
        mainCategory: tx.mainCategory,
        quantity: tx.quantityDelta,
        unit: tx.unit || "PCS",
        isSerialized: Boolean(tx.serialNumber),
        serialNumbers: [],
        minThreshold: 5,
        lastUpdated: timestamp.slice(0, 16),
        binLocation: tx.locatorId || "DEFAULT-BIN"
      };
      inventory.push(newItem);
    }
    this.saveInventory(inventory);
    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);
    if (isOffline) {
      const queue = this.getOfflineQueue();
      queue.push(tx);
      this.saveOfflineQueue(queue);
    }
    return { transaction: tx, isQueuedOffline: isOffline };
  }
  /**
   * Customer Issuances Management
   */
  getCustomerIssuances() {
    if (typeof window === "undefined") return INITIAL_CUSTOMER_ISSUANCES;
    const saved = localStorage.getItem(STORAGE_KEYS.CUSTOMER_ISSUANCES);
    const MIGRATION_WIPE_ISSUANCE_SERIALS = "SLT_PURGE_ISSUANCE_SERIALS_2026_V1";
    if (false) {
      localStorage.setItem(MIGRATION_WIPE_ISSUANCE_SERIALS, "true");
      const base = saved ? JSON.parse(saved) : INITIAL_CUSTOMER_ISSUANCES;
      const cleaned = base.map((i) => ({ ...i, serialNumber: void 0 }));
      this.saveCustomerIssuances(cleaned);
      return cleaned;
    }
    if (!saved) {
      this.saveCustomerIssuances(INITIAL_CUSTOMER_ISSUANCES);
      return INITIAL_CUSTOMER_ISSUANCES;
    }
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_CUSTOMER_ISSUANCES;
    }
  }
  saveCustomerIssuances(issuances) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.CUSTOMER_ISSUANCES, JSON.stringify(issuances));
    pushIssuancesToFirestore(issuances).catch(
      (err) => console.warn("[Firestore] Customer Issuances sync failed:", err)
    );
  }
  addCustomerIssuance(issuance) {
    const list = this.getCustomerIssuances();
    list.unshift(issuance);
    this.saveCustomerIssuances(list);
  }
  /**
   * Process a customer equipment return / collection:
   * Per user requirement:
   * - "here collective means direct collect from the customer"
   * - "retunr means from the workshops return"
   * - "when the customer details clicked the return its directly need to add under the collective only (TCOPNC-C)"
   */
  processCustomerReturn(params) {
    const {
      issuanceId,
      materialCode,
      materialDescription,
      serialNumber,
      quantity,
      unit = "UNITS",
      returnType = "TCOPNC-C",
      // Strictly Collective for direct customer returns!
      returnDate,
      itemCondition,
      accountNo,
      customerName,
      returnNotes,
      operatorName,
      operatorId
    } = params;
    const issuances = this.getCustomerIssuances();
    let updatedIssuance;
    const targetIdx = issuanceId ? issuances.findIndex((i) => i.id === issuanceId) : issuances.findIndex(
      (i) => i.status === "ACTIVE" && (serialNumber && i.serialNumber === serialNumber || i.accountNo === accountNo && i.materialCode === materialCode)
    );
    if (targetIdx >= 0) {
      issuances[targetIdx] = {
        ...issuances[targetIdx],
        status: "RETURNED_DIRECT",
        returnDate,
        returnType,
        returnCondition: itemCondition,
        returnNotes,
        returnedBy: operatorName
      };
      updatedIssuance = issuances[targetIdx];
      this.saveCustomerIssuances(issuances);
    }
    const desc = materialDescription || (updatedIssuance?.materialDescription ?? materialCode);
    const result = this.executeTransaction({
      userId: operatorId,
      userName: operatorName,
      actionType: "CUSTOMER_COLLECT",
      mainCategory: "New Connection",
      subCategory: returnType,
      // 'TCOPNC-C'
      materialCode: materialCode.toUpperCase(),
      materialDescription: desc,
      quantityDelta: quantity,
      unit,
      serialNumber: serialNumber?.trim() || void 0,
      accountNo,
      customerName,
      entryDate: returnDate,
      itemCondition,
      reasonCode: "Direct Customer Collection to Collective (TCOPNC-C)",
      notes: `Condition: ${itemCondition} | Directly collected from customer A/C ${accountNo} into Collective Stock (TCOPNC-C) | ${returnNotes || ""}`.trim()
    });
    return { transaction: result.transaction, updatedIssuance };
  }
  /**
   * Product Management: Add New Product across any of the 5 categories
   */
  addProduct(itemData, operatorName = "Mr. Kanishka", operatorId = "USR-KANISHKA") {
    const inventory = this.getInventory();
    const cleanCode = itemData.materialCode.toUpperCase().trim();
    const existingIdx = inventory.findIndex(
      (i) => i.materialCode.toUpperCase() === cleanCode && i.subCategory === itemData.subCategory
    );
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    let finalItem;
    if (existingIdx >= 0) {
      const existing = inventory[existingIdx];
      const mergedSerials = itemData.serialNumbers ? Array.from(/* @__PURE__ */ new Set([...existing.serialNumbers || [], ...itemData.serialNumbers])) : existing.serialNumbers;
      finalItem = {
        ...existing,
        ...itemData,
        id: existing.id,
        quantity: existing.quantity + itemData.quantity,
        serialNumbers: mergedSerials,
        lastUpdated: today
      };
      inventory[existingIdx] = finalItem;
    } else {
      finalItem = {
        ...itemData,
        id: itemData.id || `item-prod-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
        materialCode: cleanCode,
        quantity: Math.max(0, itemData.quantity || 0),
        receiving: itemData.receiving || 0,
        inbound: itemData.inbound || 0,
        minThreshold: itemData.minThreshold ?? 5,
        binLocation: itemData.binLocation || "BIN-01",
        lastUpdated: today
      };
      inventory.unshift(finalItem);
    }
    this.saveInventory(inventory);
    const now = /* @__PURE__ */ new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const tx = {
      id: `TX-ADD-${Date.now()}`,
      timestamp,
      entryDate: today,
      userId: operatorId,
      userName: operatorName,
      actionType: "PRODUCT_CREATE",
      mainCategory: finalItem.mainCategory,
      subCategory: finalItem.subCategory,
      materialCode: finalItem.materialCode,
      materialDescription: finalItem.description,
      quantityDelta: finalItem.quantity,
      unit: finalItem.unit,
      notes: `New product SKU added: ${finalItem.materialCode} in ${finalItem.subCategory} category (${finalItem.quantity} ${finalItem.unit}).`,
      syncStatus: this.isOffline() ? "QUEUED_OFFLINE" : "SYNCED"
    };
    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);
    return finalItem;
  }
  /**
   * Product Management: Edit Product
   */
  updateProduct(id, updates, operatorName = "Mr. Kanishka", operatorId = "USR-KANISHKA") {
    const inventory = this.getInventory();
    const idx = inventory.findIndex((i) => i.id === id);
    if (idx < 0) {
      throw new Error(`Product with ID "${id}" was not found in active inventory.`);
    }
    const oldItem = inventory[idx];
    const oldQty = oldItem.quantity;
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const updatedItem = {
      ...oldItem,
      ...updates,
      materialCode: (updates.materialCode || oldItem.materialCode).toUpperCase().trim(),
      lastUpdated: today
    };
    inventory[idx] = updatedItem;
    this.saveInventory(inventory);
    const delta = (updatedItem.quantity ?? oldQty) - oldQty;
    const now = /* @__PURE__ */ new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const tx = {
      id: `TX-EDIT-${Date.now()}`,
      timestamp,
      entryDate: today,
      userId: operatorId,
      userName: operatorName,
      actionType: "PRODUCT_UPDATE",
      mainCategory: updatedItem.mainCategory,
      subCategory: updatedItem.subCategory,
      materialCode: updatedItem.materialCode,
      materialDescription: updatedItem.description,
      quantityDelta: delta,
      unit: updatedItem.unit,
      notes: `Product updated: ${updatedItem.materialCode} (Stock changed by ${delta >= 0 ? "+" : ""}${delta} ${updatedItem.unit}).`,
      syncStatus: this.isOffline() ? "QUEUED_OFFLINE" : "SYNCED"
    };
    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);
    return updatedItem;
  }
  /**
   * Product Management: Delete Product
   */
  deleteProduct(id, operatorName = "Mr. Kanishka", operatorId = "USR-KANISHKA") {
    const inventory = this.getInventory();
    const target = inventory.find((i) => i.id === id);
    if (!target) return false;
    const now = /* @__PURE__ */ new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const timestamp = `${today} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const tx = {
      id: `TX-DEL-${Date.now()}`,
      timestamp,
      entryDate: today,
      userId: operatorId,
      userName: operatorName,
      actionType: "PRODUCT_DELETE",
      mainCategory: target.mainCategory,
      subCategory: target.subCategory,
      materialCode: target.materialCode,
      materialDescription: target.description,
      quantityDelta: -target.quantity,
      unit: target.unit,
      notes: `Product SKU deleted: ${target.materialCode} (${target.description}) removed from ${target.subCategory}.`,
      syncStatus: this.isOffline() ? "QUEUED_OFFLINE" : "SYNCED"
    };
    const updated = inventory.filter((i) => i.id !== id);
    this.saveInventory(updated);
    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);
    return true;
  }
  /**
   * Inter-Branch & Inter-District Stock Transfers (Move Order #)
   */
  getTransfers() {
    if (typeof window === "undefined") return INITIAL_TRANSFERS;
    const saved = localStorage.getItem(STORAGE_KEYS.TRANSFERS);
    if (!saved) {
      this.saveTransfers(INITIAL_TRANSFERS);
      return INITIAL_TRANSFERS;
    }
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_TRANSFERS;
    }
  }
  saveTransfers(transfers) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify(transfers));
    pushTransfersToFirestore(transfers).catch(
      (err) => console.warn("[Firestore] Transfers sync failed:", err)
    );
  }
  /**
   * Execute an Inter-Branch / Inter-District Transfer across any of the 5 categories
   * Decrements stock and creates an immutable Move Order record and Ledger transaction.
   */
  executeTransfer(params) {
    const {
      moveOrderNo,
      subCategory,
      materialCode,
      quantity,
      serialNumbers = [],
      destinationDistrict,
      destinationBranch,
      dispatchOfficer,
      carrierVehicle,
      notes,
      transferDate = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      operatorId = "USR-KANISHKA",
      operatorName = "Mr. Kanishka"
    } = params;
    if (!moveOrderNo || !moveOrderNo.trim()) {
      throw new Error("Move Order Number is mandatory for stock transfers.");
    }
    if (quantity <= 0) {
      throw new Error("Transfer quantity must be greater than zero.");
    }
    const inventory = this.getInventory();
    const itemIndex = inventory.findIndex(
      (i) => i.subCategory === subCategory && i.materialCode.toUpperCase() === materialCode.toUpperCase().trim()
    );
    if (itemIndex < 0) {
      throw new Error(`Material "${materialCode}" was not found in category "${subCategory}".`);
    }
    const item = inventory[itemIndex];
    if (item.quantity < quantity) {
      throw new Error(
        `Insufficient on-hand stock for ${item.materialCode}. Available: ${item.quantity} ${item.unit}, Requested: ${quantity} ${item.unit}.`
      );
    }
    item.quantity -= quantity;
    item.lastUpdated = transferDate;
    if (item.isSerialized && serialNumbers.length > 0) {
      const serialSet = new Set(serialNumbers);
      item.serialNumbers = (item.serialNumbers || []).filter((s) => !serialSet.has(s));
    }
    inventory[itemIndex] = item;
    this.saveInventory(inventory);
    const now = /* @__PURE__ */ new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const timestamp = `${transferDate} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const transfer = {
      id: `TR-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
      moveOrderNo: moveOrderNo.trim().toUpperCase(),
      transferDate,
      timestamp,
      subCategory,
      mainCategory: item.mainCategory,
      materialCode: item.materialCode,
      materialDescription: item.description,
      quantity,
      unit: item.unit,
      isSerialized: item.isSerialized,
      serialNumbers: serialNumbers.length > 0 ? serialNumbers : void 0,
      destinationDistrict,
      destinationBranch,
      dispatchOfficer,
      carrierVehicle,
      notes: notes?.trim() || `Inter-branch stock transfer to ${destinationBranch} (${destinationDistrict}) under Move Order #${moveOrderNo.trim().toUpperCase()}.`,
      status: "DISPATCHED"
    };
    const transfers = this.getTransfers();
    transfers.unshift(transfer);
    this.saveTransfers(transfers);
    const tx = {
      id: `TX-TR-${Date.now()}`,
      timestamp,
      entryDate: transferDate,
      userId: operatorId,
      userName: operatorName,
      actionType: "INTER_BRANCH_TRANSFER",
      mainCategory: item.mainCategory,
      subCategory: item.subCategory,
      materialCode: item.materialCode,
      materialDescription: item.description,
      quantityDelta: -quantity,
      unit: item.unit,
      serialNumber: serialNumbers.length > 0 ? serialNumbers.join(", ") : void 0,
      moveOrderNo: transfer.moveOrderNo,
      destinationDistrict,
      destinationBranch,
      notes: `Move Order #${transfer.moveOrderNo} to ${destinationBranch} (${destinationDistrict})${carrierVehicle ? ` | Carrier: ${carrierVehicle}` : ""}`,
      syncStatus: this.isOffline() ? "QUEUED_OFFLINE" : "SYNCED"
    };
    const ledger = this.getLedger();
    ledger.unshift(tx);
    this.saveLedger(ledger);
    return { transfer, transaction: tx };
  }
  /**
   * Sync all offline queued transactions when network is restored
   */
  syncOfflineQueue() {
    const queue = this.getOfflineQueue();
    if (queue.length === 0) return { syncedCount: 0 };
    const ledger = this.getLedger();
    const syncedIds = new Set(queue.map((q) => q.id));
    const updatedLedger = ledger.map((item) => {
      if (syncedIds.has(item.id)) {
        return { ...item, syncStatus: "SYNCED" };
      }
      return item;
    });
    this.saveLedger(updatedLedger);
    this.saveOfflineQueue([]);
    return { syncedCount: queue.length };
  }
  /**
   * Reset data to initial demo state
   */
  resetData() {
    this.saveInventory(INITIAL_INVENTORY);
    this.saveLedger(INITIAL_LEDGER);
    this.saveCustomerIssuances(INITIAL_CUSTOMER_ISSUANCES);
    this.saveTransfers(INITIAL_TRANSFERS);
    this.saveOfflineQueue([]);
  }
  /**
   * Authentication Session Management
   */
  getAuthSession() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }
  isAuthenticated() {
    return false;
  }
  async login(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();
    let users = this.getUsers();
    let found = users.find(
      (u) => u.email.toLowerCase() === cleanEmail && (u.password || "tech123") === cleanPass
    );
    if (!found) {
      try {
        const remoteUsers = await fetchUsersFromFirestore();
        if (remoteUsers && remoteUsers.length > 0) {
          this.setLiveUsers(remoteUsers);
          users = remoteUsers;
          found = users.find(
            (u) => u.email.toLowerCase() === cleanEmail && (u.password || "tech123") === cleanPass
          );
        }
      } catch (err) {
        console.warn("[Firestore] Remote user verification error:", err);
      }
    }
    if (found) {
      this.setUserOnlineStatus(found.id, true);
      const updatedUser = { ...found, isOnline: true, lastActive: "Just now" };
      const session = {
        email: cleanEmail,
        name: found.name,
        role: found.role,
        userId: found.id,
        loggedInAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(session));
      this.setActiveUser(updatedUser);
      return { success: true, user: updatedUser };
    }
    return {
      success: false,
      error: "Invalid SLT credentials. Please contact Kanishka IBT or Pranith (0774726136) for password reset."
    };
  }
  logout() {
    const active = this.getActiveUser();
    if (active && active.id) {
      this.setUserOnlineStatus(active.id, false);
    }
    localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
    } catch {
    }
  }
  /**
   * System Duplicate & Security Alerts
   */
  getSystemAlerts() {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem(STORAGE_KEYS.SYSTEM_ALERTS);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  }
  saveSystemAlerts(alerts) {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.SYSTEM_ALERTS, JSON.stringify(alerts));
  }
  addSystemAlert(alert) {
    const alerts = this.getSystemAlerts();
    const newAlert = {
      ...alert,
      id: `ALT-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      resolved: false
    };
    alerts.unshift(newAlert);
    this.saveSystemAlerts(alerts);
    return newAlert;
  }
  resolveSystemAlert(alertId, resolvedBy) {
    const alerts = this.getSystemAlerts().map((a) => {
      if (a.id === alertId) {
        return {
          ...a,
          resolved: true,
          resolvedAt: (/* @__PURE__ */ new Date()).toISOString(),
          resolvedBy
        };
      }
      return a;
    });
    this.saveSystemAlerts(alerts);
  }
  getUnreadAlertsCount() {
    return this.getSystemAlerts().filter((a) => !a.resolved).length;
  }
  /**
   * 30-Day Audit Ledger Retention & Auto-Prune
   */
  /**
   * Check records older than N days without downloading or deleting
   */
  getLedgerRecordsOlderThan(days = 30) {
    const ledger = this.getLedger();
    const cutoffDate = /* @__PURE__ */ new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    const cutoffTime = cutoffDate.getTime();
    return ledger.filter((item) => {
      const itemTime = new Date(item.entryDate || item.timestamp).getTime();
      return !isNaN(itemTime) && itemTime < cutoffTime;
    });
  }
  /**
   * Reset database back to official fresh baseline with accurate on-hand stock
   */
  resetToFreshDatabase() {
    if (typeof window === "undefined") return;
    const fresh = INITIAL_INVENTORY.map((item) => ({
      ...item,
      serialNumbers: []
    }));
    this.saveInventory(fresh);
    this.saveLedger([]);
    this.saveCustomerIssuances([]);
    localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify([]));
    this.saveOfflineQueue([]);
  }
  /**
   * 30-Day Audit Ledger Retention & Auto-Prune (Only called on explicit user action)
   */
  pruneLedgerOlderThan(days = 30) {
    const ledger = this.getLedger();
    const cutoffDate = /* @__PURE__ */ new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    const cutoffTime = cutoffDate.getTime();
    const pruned = [];
    const remaining = [];
    for (const item of ledger) {
      const itemTime = new Date(item.entryDate || item.timestamp).getTime();
      if (!isNaN(itemTime) && itemTime < cutoffTime) {
        pruned.push(item);
      } else {
        remaining.push(item);
      }
    }
    if (pruned.length > 0) {
      this.saveLedger(remaining);
    }
    return { pruned, remaining };
  }
};
var storageService = new StorageService();

// scripts/seedRunner.ts
var firebaseConfig2 = {
  apiKey: "AIzaSyBP7FFQfTrxh8RZeEibD9kLbXqMBqXx4I4",
  authDomain: "sltmatrix.firebaseapp.com",
  projectId: "sltmatrix",
  storageBucket: "sltmatrix.firebasestorage.app",
  messagingSenderId: "742298639929",
  appId: "1:742298639929:web:c352d1f718cebd22a677e8",
  measurementId: "G-VWYEPTYV1R"
};
var app2 = initializeApp2(firebaseConfig2);
var db2 = initializeFirestore2(app2, { ignoreUndefinedProperties: true });
var clean = (item) => JSON.parse(JSON.stringify(item));
async function batchPush(colName, items) {
  const BATCH_SIZE2 = 400;
  console.log(`Pushing ${items.length} items to collection '${colName}'...`);
  for (let i = 0; i < items.length; i += BATCH_SIZE2) {
    const chunk = items.slice(i, i + BATCH_SIZE2);
    const batch = writeBatch2(db2);
    for (const item of chunk) {
      const docRef = doc3(db2, colName, item.id);
      batch.set(docRef, clean(item));
    }
    await batch.commit();
    console.log(`  -> Committed batch ${i + 1}..${Math.min(i + BATCH_SIZE2, items.length)} for ${colName}`);
  }
}
async function main() {
  try {
    console.log("=== SLT MatriX Firestore Seeder ===");
    await batchPush("inventory", INITIAL_INVENTORY);
    await batchPush("ledger", INITIAL_LEDGER);
    await batchPush("customerIssuances", INITIAL_CUSTOMER_ISSUANCES);
    await batchPush("transfers", INITIAL_TRANSFERS);
    console.log("\u{1F389} ALL DATA SEEDED SUCCESSFULLY TO FIRESTORE!");
    process.exit(0);
  } catch (err) {
    console.error("\u274C Seeding failed:", err);
    process.exit(1);
  }
}
main();
