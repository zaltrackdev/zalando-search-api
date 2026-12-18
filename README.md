<p align="center">
  <a href="https://www.zaltrack.dev"><img src="images/banner.png" alt="Zalando Search API by ZalTrack" width="100%"></a>
</p>

# Zalando Search API

[![Get API key](https://img.shields.io/badge/ZalTrack-Get%20an%20API%20key-111827)](https://www.zaltrack.dev/signup) [![API docs](https://img.shields.io/badge/Docs-API%20reference-0EA5E9)](https://www.zaltrack.dev/docs) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **ZalTrack Zalando Search API** returns Zalando search results (sponsored included) so you can find the article reference of a product, with its title, image, price and rating.

- **Search Zalando** — Zalando search results (sponsored included), to find the article reference of a product.

Use it to let users pick a product by name before tracking it, or to look up article references from keywords.

| Endpoint | Request | Cost |
|---|---|---|
| [Search Zalando](#search-zalando) | `GET /search` | Free |

## Table of contents

- [How it works](#how-it-works)
- [Search Zalando](#search-zalando)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Use cases](#use-cases)
- [Why ZalTrack?](#why-zaltrack)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related repositories](#related-repositories)
- [Support](#support)

## How it works

1. **[Create a ZalTrack account](https://www.zaltrack.dev/signup)** and copy your API key from [your account](https://www.zaltrack.dev/app#api).
2. **Call `https://www.zaltrack.dev/api/v1`** with the header `Authorization: Bearer YOUR_API_KEY`.
3. **Use the result** in your app, or let ZalTrack email you when a price moves.

```bash
export ZALTRACK_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

## Search Zalando

Zalando search results (sponsored included), to find the article reference of a product. Free, limited to 30 searches per hour.

`GET https://www.zaltrack.dev/api/v1/search` · **Free** · [API reference](https://www.zaltrack.dev/docs)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `query` | query | string | ✅ | Keywords |
| `marketplace` | query | string (`de`, `fr`, `it`, `es`, `co.uk`, `nl`) | — | Zalando store, e.g. de for zalando.de |

### Python example

```python
import os

import requests

API_KEY = os.environ["ZALTRACK_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.get(
    "https://www.zaltrack.dev/api/v1/search",
    headers=HEADERS,
    params={
        "query": "nike trainers",
        "marketplace": "de",
    },
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type SearchZalando = {
  results?: {
    article_id?: string;
    title?: string;
    image?: string;
    price?: number;
    currency?: string;
    rating?: number;
    reviews_count?: number;
  }[];
};

const headers = { Authorization: `Bearer ${process.env.ZALTRACK_API_KEY!}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "query": "nike trainers",
  "marketplace": "de",
});

const response = await fetch(`https://www.zaltrack.dev/api/v1/search?${params}`, { headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as SearchZalando;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "results": [
    {
      "article_id": "NI112N022-A11",
      "title": "Nike Sportswear Trainers",
      "image": "https://img01.ztat.net/article/spp-media-p1/0a1b2c3d4e5f/NI112N022-A11.jpg",
      "price": 99.95,
      "currency": "EUR",
      "rating": 4.4,
      "reviews_count": 12873
    }
  ]
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] |  |
| `results[].article_id` | string | Zalando article reference (NI112N022-A11), to track or read its history |
| `results[].title` | string | Product title |
| `results[].image` | string | Main product image |
| `results[].price` | number | Price shown in the results |
| `results[].currency` | string | ISO 4217 code of the marketplace |
| `results[].rating` | number | Average rating out of 5 |
| `results[].reviews_count` | integer | Number of reviews |

## Code examples in other languages

Ready-to-run examples live in [`examples/`](examples); each reads your key from `ZALTRACK_API_KEY`.

| Language | `search` |
|---|---|
| cURL (Bash) | [search.sh](examples/curl/search.sh) |
| PHP | [search.php](examples/php/search.php) |
| C# | [Search.cs](examples/csharp/Search.cs) |
| Go | [search.go](examples/go/search.go) |
| Java | [SearchExample.java](examples/java/SearchExample.java) |
| Ruby | [search.rb](examples/ruby/search.rb) |
| Node.js | [search.mjs](examples/nodejs/search.mjs) |

## Use cases

- **Article lookup** — Turn a product name into a Zalando article reference.
- **Product pickers** — Let users search Zalando from your app, then track what they choose.
- **Assortment checks** — See what comes up for a keyword on each Zalando store.

## Why ZalTrack?

- **A watchlist that runs on its own** — each product is checked on schedule, from every 5 minutes to every 24 hours depending on the plan.
- **Price history for any article** — read every price ZalTrack has seen, free and without tracking the product.
- **Alerts by email** — price drops, target prices and products back in stock.
- **Pay for what you check** — each price check costs 1 credit (about 30 credits a month for a product checked daily) and failed checks are refunded. Free for 50 products.
- **Use it your way** — the same API key works with the REST API, the MCP server and the Chrome extension.
- **Copy-paste examples** — Python and TypeScript in each README, 7 more languages in `examples/`.

## FAQ

### How do I authenticate?

[Create a ZalTrack account](https://www.zaltrack.dev/signup), copy your API key from [your account](https://www.zaltrack.dev/app#api) and send it as `Authorization: Bearer YOUR_API_KEY` with every request to `https://www.zaltrack.dev/api/v1`. Keys start with `zal_`.

### How much does it cost?

`GET /search`: Free. ZalTrack is free for 50 products; a product checked daily uses about 30 credits a month and failed checks are refunded. See [ZalTrack pricing](https://www.zaltrack.dev/pricing).

### Is it really free?

Yes, no credit is used. It is limited to 30 searches per hour.

### Can I track a search result by its reference?

Yes: an article returned by `GET /search` is known to ZalTrack, so `POST /products` accepts its `article_id` alone.

### Which Zalando stores are supported?

28: zalando.de (`de`), zalando.fr (`fr`), zalando.it (`it`), zalando.es (`es`), zalando.co.uk (`co.uk`), and `nl`, `be`, `at`, `ch`, `pl`, `se`, `dk`, `no`, `fi`, `ie`, `pt`, `cz`, `sk`, `hu`, `ro`, `si`, `hr`, `bg`, `gr`, `lt`, `lv`, `ee` and `lu`, each in its own currency.

### Where do I find the article reference?

It is the code at the end of a Zalando product link, like `NI112N022-A11`. A reference alone works only for an article ZalTrack already knows (a search result, or one added by its link before): otherwise send the link.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use ZalTrack from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@zaltrack/sdk`](https://www.npmjs.com/package/@zaltrack/sdk) | `npm install @zaltrack/sdk` |
| Python | [`zaltrack`](https://pypi.org/project/zaltrack/) | `pip install zaltrack` |
| Go | [`zaltrack-go`](https://pkg.go.dev/github.com/zaltrackdev/zaltrack-go) | `go get github.com/zaltrackdev/zaltrack-go` |
| .NET | [`ZalTrack`](https://www.nuget.org/packages/ZalTrack) | `dotnet add package ZalTrack` |
| Ruby | [`zaltrack`](https://rubygems.org/gems/zaltrack) | `gem install zaltrack` |
| PHP | [`zaltrack/sdk`](https://packagist.org/packages/zaltrack/sdk) | `composer require zaltrack/sdk` |
| Java | [`zaltrack-java`](https://github.com/zaltrackdev/zaltrack-java) | build from source, see its README |
| CLI | [`@zaltrack/cli`](https://www.npmjs.com/package/@zaltrack/cli) | `npm install -g @zaltrack/cli` |
| MCP server | [`@zaltrack/mcp`](https://www.npmjs.com/package/@zaltrack/mcp) | `npx -y @zaltrack/mcp` |

## Related repositories

- [Zalando Price Tracker API](https://github.com/zaltrackdev/zalando-price-tracker-api)
- [Zalando Price History API](https://github.com/zaltrackdev/zalando-price-history-api)
- [Zalando Price Alerts API](https://github.com/zaltrackdev/zalando-price-alerts-api)
- [All ZalTrack repositories](https://github.com/zaltrackdev)

## Support

- 📚 Read the [API reference](https://www.zaltrack.dev/docs).
- ✉️ Write to [contact@zaltrack.dev](mailto:contact@zaltrack.dev).
- 🔑 [Get your API key](https://www.zaltrack.dev/signup).

---

<p align="center">
  <a href="https://www.zaltrack.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="ZalTrack" height="28">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.zaltrack.dev">ZalTrack</a>. Examples are released under the MIT license.</sub>
</p>
