// lib/contact/rateLimit.ts
// Limite le nombre d'envois par adresse IP, contre les scripts qui postent en boucle.
// Le compteur vit en mémoire : il est propre à chaque instance du serveur
// et repart de zéro quand elle redémarre.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

interface Counter {
  count: number;
  resetAt: number;
}

const counters = new Map<string, Counter>();

function removeExpired(now: number) {
  for (const [ip, counter] of counters) {
    if (counter.resetAt <= now) counters.delete(ip);
  }
}

// Vercel écrit lui-même cet en-tête : le visiteur ne peut pas le falsifier.
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || "unknown";
}

// Compte la requête. Renvoie 0 si elle est acceptée, sinon les secondes à attendre.
export function getRetryAfter(ip: string, now: number = Date.now()): number {
  removeExpired(now);

  const counter = counters.get(ip);
  if (!counter) {
    counters.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return 0;
  }
  if (counter.count >= MAX_REQUESTS) {
    return Math.ceil((counter.resetAt - now) / 1000);
  }
  counter.count += 1;
  return 0;
}
