// Chat preview ke liye: naam aur banne ki date
export default async function handler(req, res) {
  const id = String(req.query.id || "");
  if (!/^[A-Z0-9]{10}$/.test(id)) return res.status(404).send("Not found");
  const key = "sb_publishable_q2iCFh5rp7-I_soBUPByOg_KpB3lFsz";
  const r = await fetch("https://cfaysiozwsmvtqqqxmre.supabase.co/rest/v1/rpc/get_wish", { method: "POST", headers: { apikey: key, "Content-Type": "application/json" }, body: JSON.stringify({ p_id: id }) });
  const t = r.ok && (await r.json());
  if (!t) return res.status(404).send("Not found");
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const made = new Date(t.at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send(`<!DOCTYPE html><meta charset="utf-8">
<meta property="og:title" content="${esc(t.name)}'s New Year wish">
<meta property="og:description" content="Made on ${made}. Leave a gift, it opens on 1 January.">
<meta property="og:image" content="https://${esc(req.headers.host)}/og.png">
<script>location.replace("/#t=${id}")</script>`);
}
