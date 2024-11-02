import { writable } from 'svelte/store';
import type { UserAmmo, User } from '../types';

export const user = writable<User>({ uid: "", displayName: "", email: "" });

export const restockNumber = writable(100);

export const userData = writable<UserAmmo[]>([]);

export const autoSaveAmmo = writable<boolean>();