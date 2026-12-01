// Search Zalando – Node.js example (Node 18+, ES module)
// Usage: ZALTRACK_API_KEY=your-key node search.mjs

const headers = { Authorization: `Bearer ${process.env.ZALTRACK_API_KEY}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "query": "nike trainers",
  "marketplace": "de",
});
const response = await fetch(`https://www.zaltrack.dev/api/v1/search?${params}`, { headers });
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
