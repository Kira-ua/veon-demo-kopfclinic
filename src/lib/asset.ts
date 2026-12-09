// Public files work both at "/" and under a sub-path build (`npm run build -- --base /<repo>/`).
const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const asset = (path: string): string => base + path.replace(/^\//, "");
