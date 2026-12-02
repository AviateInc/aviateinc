"use client";

import { useSyncExternalStore } from "react";

type ThemePreference = "system" | "light" | "dark";
const storageKey = "aviateinc-theme";
let preference: ThemePreference = "system";

function readPreference(): ThemePreference {
    try {
        const saved = localStorage.getItem(storageKey);
        if (saved === "light" || saved === "dark" || saved === "system") {
            return saved;
        }
    } catch {
        // Keep the in-memory preference when browser storage is unavailable.
    }
    return preference;
}

function applyTheme() {
    const selected = readPreference();
    const dark =
        selected === "dark" ||
        (selected === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
}

function subscribe(onChange: () => void) {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
        applyTheme();
        onChange();
    };
    update();
    media.addEventListener("change", update);
    window.addEventListener("storage", update);
    window.addEventListener("aviateinc-theme-change", update);
    return () => {
        media.removeEventListener("change", update);
        window.removeEventListener("storage", update);
        window.removeEventListener("aviateinc-theme-change", update);
    };
}

export default function ThemeControl() {
    const selected = useSyncExternalStore(subscribe, readPreference, () => "system");

    return (
        <label className="flex min-h-11 items-center gap-[.35rem] rounded-md border border-line bg-surface pl-[.65rem] text-ink max-md:gap-[.1rem] max-md:pl-[.4rem] max-[380px]:pl-[.2rem]">
            <svg
                className="size-[18px] max-md:w-4 max-[380px]:hidden"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </svg>
            <span className="sr-only">Color theme</span>
            <select
                className="min-h-11 max-w-28 cursor-pointer rounded-md border-0 bg-surface px-[.35rem] py-2 text-sm text-ink max-md:max-w-22 max-md:px-[.2rem]"
                value={selected}
                onChange={(event) => {
                    preference = event.target.value as ThemePreference;
                    try {
                        localStorage.setItem(storageKey, preference);
                    } catch {
                        /* Use memory for this visit. */
                    }
                    window.dispatchEvent(new Event("aviateinc-theme-change"));
                }}
            >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
            </select>
        </label>
    );
}
