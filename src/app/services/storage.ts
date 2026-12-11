import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class Storage {
    set(key: string, value: any): void {
        localStorage.setItem(key, JSON.stringify(value));
    }

    get(key: string, defaultValue: any): any {
        const raw = localStorage.getItem(key);
        if (!raw) return defaultValue;
        try {
            return JSON.parse(raw);
        } catch {
            return defaultValue;
        }
    }

    remove(key: string): void {
        localStorage.removeItem(key);
    }
}
