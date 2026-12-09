# Figure – Frontend

Next.js 14 (App Router) + TypeScript + Tailwind. Mobile-first.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
```
Runs on **mock data** by default (`NEXT_PUBLIC_USE_MOCK=true` in `.env.local`).
Any email/password signs in. When the Java backend is ready, set `NEXT_PUBLIC_USE_MOCK=false`
and `NEXT_PUBLIC_API_URL` to the backend URL.

## Structure
- `src/app` – pages (`/`, `/sign-in`, `/sign-up`, and `(app)/` for the signed-in screens)
- `src/lib/api.ts` – **the only place that talks to the backend**; change endpoints here
- `src/lib/types.ts` – data shapes the FE expects (backend DTOs should match these)
- `src/lib/mock.ts` – mock data
- `src/app/(app)/ai-chat/page.tsx` – AI business assistant chat (full screen, no app shell)

## Proposed API contract (for the backend)
All endpoints except `/auth/*` need `Authorization: Bearer <token>`. Amounts are plain numbers in MYR.
Errors: non-2xx with JSON `{ "message": "..." }`.

| Method | Path | Request | Response |
|---|---|---|---|
| POST | `/auth/register` | `{companyName, email, password}` | `{token, user:{id, companyName, email}}` |
| POST | `/auth/login` | `{email, password}` | `{token, user}` |
| GET | `/auth/me` | – | `{id, companyName, email}` |
| GET | `/dashboard?period=all\|day\|week\|month\|year` | – | `{period, revenue:{amount,changePct}, profit:{amount,changePct}, unitsSold:{count,changePct}, updatedAt}` |
| GET | `/reports/profit?month=1-12&year=YYYY` | – | `{month, year, revenue, cost, profit}` |
| GET | `/reports/expenses?month=1-12&year=YYYY` | – | `{month, year, total, breakdown:[{category, amount}]}` |
| GET | `/inventory` | – | `[{id, name, stock}]` |
| POST | `/sales/scan` | multipart, field `images` (1+ receipt photos) | `{receipts:[{id, items:[string], income}]}` – BE runs 
| POST | `/ai/chat` | `{message}` | `{id, label?, headline?, text, metrics?:[{label, value, changePct?}], source?}` – see AI chat below |OCR **and saves** the sales |

Expense categories used by the design: Salary, Suppliers, Fees, Marketing, Others.

### Export (spreadsheet)
`GET /export?scope=all|summary|sales|expenses|inventory&month=1-12&year=YYYY&format=xlsx` → binary `.xlsx`.
Suggested sheets: **Summary** (revenue, cost, profit, total expenses, capital), **Sales** (date, receipt, items, income),
**Expenses** (date, category, amount), **Inventory** (product, stock). `scope=all` returns every sheet; the others return one.
In mock mode the FE downloads a `.csv` instead.

### AI chat
`POST /ai/chat` with body `{ "message": "How were sales this week?" }`.

Only `id` and `text` are required. `label`, `headline`, `metrics` and `source` are optional,
and the answer card in the FE adapts to whichever fields are present.

```json
{
  "id": "msg_123",
  "label": "Weekly sales",
  "headline": "Revenue is up this week",
  "text": "You brought in RM 12,480, up 8.4% from last week.",
  "metrics": [
    { "label": "Revenue", "value": "RM 12,480", "changePct": 8.4 },
    { "label": "Orders", "value": "186", "changePct": 6.9 }
  ],
  "source": "Sales dashboard"
}
```

Notes:
- `metrics[].value` is a display string (already formatted, e.g. `"RM 12,480"`), not a raw number.
- `changePct` can be negative; the FE shows an up or down arrow accordingly.
- The FE currently sends only the latest message and does not keep history across page reloads.
  If the AI needs conversation context, add a `history` field to the request.
- Mock mode answers keywords like "sales", "week" and "stock" with example data.