interface UserAmmo {
	ammoUUID: string;
	name: string;
	count: number;
	restockNumber: number;
	grain: number | string;
	type: string;
}

interface User {
	uid: string;
	displayName: string;
	email: string;
}

export type { UserAmmo, User };
