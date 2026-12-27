import { LINKS } from "@/lib/site";

const STATUS_URL = "https://www.aqvessa.org/api/downloads";

export type Downloads = { windows: boolean; mac: boolean; linux: boolean; any: boolean };

/** Reads AQVESSA's answer. Anything missing or unexpected counts as off. */
export function parseDownloads(data: unknown): Downloads {
  const available = (data as { available?: Record<string, unknown> } | null)?.available;
  const on = (href: string) => available?.[href.slice(href.lastIndexOf("/") + 1)] === true;
  const windows = on(LINKS.desktop.windows);
  const mac = on(LINKS.desktop.mac);
  const linux = on(LINKS.desktop.linux);
  return { windows, mac, linux, any: windows || mac || linux };
}

/**
 * Which Desktop installers the owner has turned on in the AQVESSA dashboard (aqvessa.org/admin).
 * Pages pick up a change within a few minutes. The links themselves are checked on every click, so an
 * installer that was just turned off is refused even while an older page still shows its button.
 */
export async function getDownloads(): Promise<Downloads> {
  try {
    const response = await fetch(STATUS_URL, { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error(`answered ${response.status}`);
    return parseDownloads(await response.json());
  } catch (error) {
    // The downloads go through the same website, so without an answer they would not work either.
    console.error("[downloads] status not read", error instanceof Error ? error.message : error);
    return parseDownloads(null);
  }
}
