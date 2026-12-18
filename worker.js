// Friesenstube: liefert die Event-Tabelle über die eigene Domain aus (/events.csv),
// damit Besucher keine Verbindung zu Google aufbauen. Alle anderen Dateien liefert Cloudflare direkt aus.
const SHEET = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRP36BrTPRvtd5_KXb7oKPaILi7nILsqRyGTvpGUI0mqNBkUAr4par7_Us1p_wdO9zhkCh8tTKddhda/pub?output=csv';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/events.csv') {
      try {
        const r = await fetch(SHEET, { cf: { cacheTtl: 300, cacheEverything: true } });
        if (!r.ok) throw new Error('Google ' + r.status);
        return new Response(await r.text(), {
          headers: { 'content-type': 'text/csv; charset=utf-8', 'cache-control': 'public, max-age=300' }
        });
      } catch (e) {
        return new Response('', { status: 502 });
      }
    }
    return new Response('Seite nicht gefunden', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
};
