import { writable, get } from 'svelte/store';
import type { UserAmmo, User } from '../types';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export let loadingState = writable(true);

// user and related settings are stored globally; everything accesses this single source of truth.
export const user = writable<User | null>(null);

export const restockNumber = writable(100);
export const autoSaveAmmo = writable(false);
export const userData = writable<UserAmmo[]>([]);

// internal helpers -------------------------------------------------
async function loadFirestoreData(uid: string) {
    try {
        const ref = doc(db, 'ammo', uid);
        const snap = await getDoc(ref);
        if (!snap.exists()) return;
        const data = snap.data();
        userData.set((Object.values(data.ammo ?? []) as UserAmmo[]) || []);
        restockNumber.set(data.restockNumber ?? 100);
        autoSaveAmmo.set(data.autoSave ?? false);
    } finally {
        loadingState.set(false);
    }
}

async function persistFirestore() {
    const u = get(user);
    if (!u) return;
    const ref = doc(db, 'ammo', u.uid);
    await updateDoc(ref, {
        ammo: get(userData),
        restockNumber: get(restockNumber),
        autoSave: get(autoSaveAmmo)
    });
}

// public APIs ------------------------------------------------------
export async function addOrUpdateAmmo(ammo: UserAmmo): Promise<void> {
    const current = get(userData);
    const arr = [...current];
    const idx = arr.findIndex((a) => a.ammoUUID === ammo.ammoUUID);
    if (idx !== -1) {
        arr[idx] = ammo;
    } else {
        arr.unshift(ammo);
    }
    userData.set(arr);
    // return the persistence promise so callers can await completion
    return persistFirestore();
}

export async function removeAmmo(uuid: string): Promise<void> {
    userData.update((arr) => arr.filter((a) => a.ammoUUID !== uuid));
    return persistFirestore();
}

export function setRestockNumber(n: number) {
    restockNumber.set(n);
    persistFirestore();
}

export function setAutoSave(v: boolean) {
    autoSaveAmmo.set(v);
    persistFirestore();
}

export function initializeUser() {
    onAuthStateChanged(auth, async (fbUser) => {
        if (fbUser) {
            const u: User = {
                uid: fbUser.uid,
                displayName: fbUser.displayName ?? '',
                email: fbUser.email ?? ''
            };
            user.set(u);
            await loadFirestoreData(u.uid);
        } else {
            user.set(null);
            userData.set([]);
            restockNumber.set(100);
            autoSaveAmmo.set(false);
            loadingState.set(false);
        }
    });
}
