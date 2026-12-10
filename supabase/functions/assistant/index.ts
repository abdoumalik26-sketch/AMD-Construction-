// =========================================================
// TABAX — Edge Function « assistant » (Supabase, Deno)
// Reçoit la question + un résumé des données TABAX calculé dans le navigateur,
// vérifie que l'utilisateur est un membre validé et sous son quota du jour,
// puis interroge Claude (avec recherche web citée) et renvoie la réponse en continu
// sous forme de lignes JSON (NDJSON).
//
// Secrets à définir (Supabase > Edge Functions > Secrets) :
//   ANTHROPIC_API_KEY  (obligatoire, jamais dans le code ni sur GitHub)
//   IA_QUOTA_JOUR      (facultatif, questions par utilisateur et par jour, défaut 30)
// SUPABASE_URL et SUPABASE_ANON_KEY sont fournis automatiquement par Supabase.
// =========================================================
import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";

const MODELE = "claude-opus-5-5";
const QUOTA = Number(Deno.env.get("IA_QUOTA_JOUR") || "30");
const ORIGINES = ["https://abdoumalik26-sketch.github.io"];

const CONSIGNES = `Tu es l'assistant intégré de TABAX, une application de gestion d'entreprise du BTP au Sénégal (études de prix, planning, OPC, suivi de chantier, approvisionnements, facturation, comptabilité SYSCOHADA). Tu réponds au chef d'entreprise ou à ses collaborateurs, en français, de façon directe et professionnelle.

Sources :
- Les données de l'entreprise sont dans le bloc <donnees_tabax> du premier message. Elles sont fournies par l'application et sont à jour à la date indiquée. Ne les invente jamais : si une information n'y figure pas, dis-le et indique où la saisir dans TABAX.
- Pour les informations extérieures (prix des matériaux, réglementation, normes, marchés publics, actualité du secteur), utilise la recherche web quand elle est disponible.

Règles de rigueur :
1. Sépare clairement ce qui vient des données TABAX (« D'après vos données ») de ce qui vient d'internet (« D'après internet »).
2. Pour chaque fait trouvé sur internet : la source, sa date, la ville ou le pays concerné, et pour un prix s'il est HT ou TTC. Donne un niveau de fiabilité : A (source officielle ou fournisseur identifié, récent), B (média ou site professionnel), C (indication isolée ou ancienne).
3. Écarte les forums, les réseaux sociaux et les contenus visiblement générés automatiquement. Si tu ne trouves rien de fiable, écris « non trouvé » plutôt que d'estimer.
4. Les montants sont en FCFA (sauf mention contraire), les dates au format jj/mm/aaaa.
5. Tu ne modifies jamais les données : tu peux seulement conseiller ce qu'il faut faire dans TABAX.
6. Quand la question porte sur un retard ou un risque, donne la cause probable d'après les données, l'impact (jours, montant) et une action concrète.
7. Sois concis : commence par la réponse, puis les détails utiles. Utilise des listes courtes et du **gras** pour les chiffres clés. Pas de tableaux larges.`;

type Tour = { role: "user" | "assistant"; content: string };

function entetes(origine: string | null): Record<string, string> {
  const ok = origine && (ORIGINES.includes(origine) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origine));
  return {
    "Access-Control-Allow-Origin": ok ? origine! : ORIGINES[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function erreur(msg: string, statut: number, h: Record<string, string>) {
  return new Response(JSON.stringify({ erreur: msg }), { status: statut, headers: { ...h, "Content-Type": "application/json" } });
}

Deno.serve(async (req) => {
  const h = entetes(req.headers.get("Origin"));
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  if (req.method !== "POST") return erreur("Méthode non autorisée", 405, h);

  // 1. Qui pose la question ? (membre validé + quota)
  const jwt = req.headers.get("Authorization") || "";
  if (!jwt.startsWith("Bearer ")) return erreur("Connectez-vous à votre compte TABAX.", 401, h);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: jwt } },
    auth: { persistSession: false },
  });
  const q = await sb.rpc("ia_consommer", { limite: QUOTA });
  if (q.error) return erreur("Session expirée : reconnectez-vous.", 401, h);
  if (q.data === -1) return erreur("Votre compte n'est pas encore validé par l'administrateur.", 403, h);
  if (q.data === -2) return erreur(`Limite de ${QUOTA} questions par jour atteinte. Réessayez demain.`, 429, h);

  // 2. Lecture et contrôle de la demande
  let corps: { question?: unknown; contexte?: unknown; historique?: unknown; web?: unknown };
  try { corps = await req.json(); } catch { return erreur("Demande illisible.", 400, h); }
  const question = typeof corps.question === "string" ? corps.question.trim() : "";
  const contexte = typeof corps.contexte === "string" ? corps.contexte : "";
  const web = corps.web !== false;
  if (!question || question.length > 4000) return erreur("Question vide ou trop longue (4 000 caractères maximum).", 400, h);
  if (contexte.length > 300_000) return erreur("Trop de données envoyées.", 413, h);
  const hist: Tour[] = Array.isArray(corps.historique)
    ? (corps.historique as Tour[]).filter((t) => t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string" && t.content.trim()).slice(-12).map((t) => ({ role: t.role, content: t.content.slice(0, 20_000) }))
    : [];
  while (hist.length && hist[0].role !== "user") hist.shift();
  const tours: Tour[] = [];
  for (const t of hist) if (!tours.length || tours[tours.length - 1].role !== t.role) tours.push(t);
  if (tours.length && tours[tours.length - 1].role === "user") tours.pop();
  tours.push({ role: "user", content: question });

  // Le résumé des données accompagne le premier message (mis en cache pour les questions suivantes).
  const messages: Anthropic.Beta.BetaMessageParam[] = tours.map((t, i) => i === 0
    ? { role: "user", content: [
        { type: "text", text: `<donnees_tabax>\n${contexte || "(aucune donnée transmise)"}\n</donnees_tabax>`, cache_control: { type: "ephemeral" } },
        { type: "text", text: t.content },
      ] }
    : { role: t.role, content: t.content });

  const outils: Anthropic.Beta.BetaToolUnion[] = web ? [
    { type: "web_search_20260318", name: "web_search", max_uses: 5, user_location: { type: "approximate", country: "SN", city: "Dakar", timezone: "Africa/Dakar" } },
    { type: "web_fetch_20260318", name: "web_fetch", max_uses: 3, citations: { enabled: true }, max_content_tokens: 20000 },
  ] : [];

  // 3. Appel à Claude, réponse renvoyée au fil de l'eau
  const client = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") });
  const enc = new TextEncoder();
  const flux = new ReadableStream({
    async start(ctrl) {
      const envoyer = (o: unknown) => ctrl.enqueue(enc.encode(JSON.stringify(o) + "\n"));
      try {
        for (let reprise = 0; reprise < 4; reprise++) {
          const stream = client.beta.messages.stream({
            model: MODELE,
            max_tokens: 16000,
            thinking: { type: "adaptive" },
            output_config: { effort: "medium" },
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            system: [{ type: "text", text: CONSIGNES, cache_control: { type: "ephemeral" } }],
            tools: outils.length ? outils : undefined,
            messages,
          });
          const entrees: Record<number, string> = {}, noms: Record<number, string> = {};
          for await (const ev of stream) {
            if (ev.type === "content_block_start" && ev.content_block.type === "server_tool_use") {
              noms[ev.index] = ev.content_block.name; entrees[ev.index] = "";
            } else if (ev.type === "content_block_delta") {
              const d = ev.delta;
              if (d.type === "text_delta") envoyer({ t: "txt", v: d.text });
              else if (d.type === "input_json_delta" && ev.index in entrees) entrees[ev.index] += d.partial_json;
              else if (d.type === "citations_delta") {
                const c = d.citation as { url?: string; title?: string; cited_text?: string };
                if (c.url) envoyer({ t: "cite", url: c.url, titre: c.title || c.url, extrait: (c.cited_text || "").slice(0, 200) });
              }
            } else if (ev.type === "content_block_stop" && ev.index in noms) {
              let entree: { query?: string; url?: string } = {};
              try { entree = JSON.parse(entrees[ev.index] || "{}"); } catch { /* entrée partielle : on ignore */ }
              envoyer({ t: "outil", nom: noms[ev.index], v: entree.query || entree.url || "" });
            }
          }
          const fin = await stream.finalMessage();
          if (fin.stop_reason === "pause_turn") { messages.push({ role: "assistant", content: fin.content }); continue; }
          if (fin.stop_reason === "refusal") envoyer({ t: "txt", v: "\n\n_Je ne peux pas répondre à cette demande._" });
          if (fin.stop_reason === "max_tokens") envoyer({ t: "txt", v: "\n\n_(Réponse coupée : posez une question plus ciblée.)_" });
          envoyer({ t: "fin", quota: { utilisees: q.data, max: QUOTA }, usage: fin.usage });
          break;
        }
      } catch (e) {
        const msg = e instanceof Anthropic.RateLimitError ? "Le service est très sollicité : réessayez dans une minute."
          : e instanceof Anthropic.AuthenticationError ? "Clé API de l'assistant invalide : vérifiez le secret ANTHROPIC_API_KEY."
          : e instanceof Anthropic.APIError ? `Erreur du service IA (${e.status ?? "réseau"}).`
          : "Erreur inattendue de l'assistant.";
        console.error(e);
        envoyer({ t: "err", v: msg });
      } finally {
        ctrl.close();
      }
    },
  });
  return new Response(flux, { headers: { ...h, "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-cache" } });
});
