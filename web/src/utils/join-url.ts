/** Menggabungkan base URL dan path tanpa garis miring ganda. */
export function joinUrl(base: string, path: string): string {
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
