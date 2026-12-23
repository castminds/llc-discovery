const pages = new Map();

/** Register pages by name so they can link without importing each other. */
export function registerPages(entries) {
    for (const [name, show] of Object.entries(entries)) {
        pages.set(name, show);
    }
}

export function openPage(name, ...details) {
    const show = pages.get(name);
    if (!show) {
        throw new Error(`Unknown page: ${name}`);
    }
    show(...details);
}
