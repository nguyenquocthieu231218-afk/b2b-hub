# CONTENT_SOP.md — StackEvalify v2.4

Phiên bản: 2.4 · Cập nhật: 2026-12-18  
Đối tượng: finance / operations buyers US và UK · Bài xuất bản: tiếng Anh  
Luồng: raw sources → Pass 1 trích xuất, mô hình hóa & viết → Pass 2 kiểm tra độc lập & sửa → duyệt bản cuối.

## 1. Cách dùng nhanh

1. Chọn `WEB_CHAT` nếu copy giữa trình duyệt và VS Code; chọn `REPO_AGENT` nếu agent truy cập và sửa được repo.
2. Dán brief và nguồn thô theo Mục 3. Chạy Pass 1 với SOP v2.4 này.
3. Cùng chat: chạy Pass 2 trên kết quả. Chat mới: mang theo draft, Handoff và chứng cứ theo Mục 8 (nếu chỉ có bản TSX rời, áp dụng quy tắc degraded audit tại Mục 8).
4. Nhận gói nội dung đúng chế độ, bảng audit và bảng sửa lỗi chi tiết. Duyệt, tích hợp, chạy check phù hợp.

| Giữ từ v2.2 & v2.3.1 | Nâng cấp cốt lõi v2.4 |
| --- | --- |
| AI tự lập S/C/A/B; ba chế độ giá; ba vị trí CTA; tiền USD/GBP chính; không đổi "không công bố" thành `$0`. | Chuẩn **3 mảnh chống bài AI hàng loạt**: `lib/<slug>-tco.ts` + `components/<Name>TcoCalculator.tsx` + `app/guides/<slug>/page.tsx`[cite: 8, 9]. |
| 3 nhãn giá (`Published starting price`, `base-price subtotal`, `incomplete estimate`) và phép nhân tháng × 12. | Khóa mặc định **Dark Mode Native** (`slate-100 / 300 / 400 / 900 / 950`) hoặc dùng `GuideLayout` đồng bộ theme. |
| Quy tắc degraded audit khi thiếu Handoff; answer block 40–50 từ có ngoại lệ ghi nhận lý do. | Đa dạng hóa cấu trúc mục theo đúng cơ chế phình chi phí (cost explosion) của từng cặp SaaS, cấm rập khuôn tiêu đề. |

## 2. Hai chế độ đầu ra & Kiến trúc chuẩn v2.4

### Hợp đồng đầu ra

| Chế độ | Bài guide TCO mới (Standard v2.4) | Bài hiện hữu |
| --- | --- | --- |
| `WEB_CHAT` — mặc định | Xuất đủ: (1) `lib/<slug>-tco.ts`, (2) `components/<Name>TcoCalculator.tsx` (khi là bài TCO), (3) toàn bộ `app/guides/<slug>/page.tsx`, và (4) snippet entry thêm vào `lib/guides.ts` với mốc chèn rõ. Không dùng dấu `+` hoặc header `@@`. | Toàn bộ file khi có đủ bản gốc; nếu chỉ có đoạn nguồn, xuất replacement snippet với mốc chèn rõ, giữ phần không được cung cấp. |
| `REPO_AGENT` | Tạo/sửa trực tiếp các file trên trong repo và hiển thị `git diff` thực tế sau khi sửa. | Sửa đúng file và hiển thị diff thực tế khi cần. Không tự đoán hunk offsets. |

*Ngoại lệ:* Với bài hướng dẫn thuần khái niệm/checklist không có bài toán TCO biến thiên, có thể bỏ qua component calculator và chỉ xuất `page.tsx` + entry `lib/guides.ts`. Không tạo `article.json`, `body.mdx`, `review.json` hay file audit trong repo.

### Kiến trúc 3 mảnh cho bài TCO (Anti-Commodity Standard)

1. **Separated Data & Primary Source Ledger (`lib/<slug>-tco.ts`)**
   - Lưu toàn bộ đơn giá công bố, giới hạn gói và giả định mô hình dưới dạng TypeScript constants (không hardcode rải rác trong JSX prose).
   - Chứa mảng `SOURCES` với URL gốc chính thức của hãng (pricing/docs/licensing PDF) và ngày xác minh `verifiedAt` (`YYYY-MM-DD`).
   - Không cào hoặc trích dẫn điểm review từ G2, Capterra, TrustRadius.

2. **Interactive Client-Side TCO Simulator (`components/<Name>TcoCalculator.tsx`)**
   - Dùng `'use client'`, React `useState` / `useMemo`, thanh trượt (range sliders) theo đúng biến số chi phí của ngách (seats, AI credits, hosts, GB ingest, log retention...).
   - Hiển thị động chi phí 12 tháng ước tính của từng hãng, độ chênh lệch (spread/crossover point) và link nguồn gốc kèm `verifiedAt` ngay bên dưới.
   - Bắt buộc dùng class **Dark Mode Native** (`text-slate-100`, `text-slate-300/400`, `bg-slate-900/950`, `border-slate-700/800`).

3. **Page TSX (`app/guides/<slug>/page.tsx`) + Registry (`lib/guides.ts`)**
   - Ưu tiên dùng `GuideLayout` (khi phù hợp cấu trúc hiện tại của repo) hoặc `<article>` chuẩn Dark Mode Native — **tuyệt đối không dùng class nền sáng** (`text-slate-900`, `bg-slate-50`).
   - Đăng ký bài vào `lib/guides.ts` đúng schema `{ title, href, description, stage }`.

### Snapshot tham chiếu

`main: 7e04966cc3f05f8e698cfc12f0f63779a6360254` (kiểm tra ngày 2026-11-29).
- `lib/guides.ts` chứa `guides` (`as const`) và `guideMetadata`; `app/sitemap.ts` đọc từ `guides`.
- `GuideLayoutProps`: `{ guide: BuyingGuide; contents: { id: string; title: string }[]; children: ReactNode }`.
- Nhãn audit: `FORMAT_BASELINE` khi dùng đúng khung nhúng; `BUILD_NOT_RUN` khi chưa chạy build; `FORMAT_UNVERIFIED` chỉ khi có bằng chứng codebase đã khác[cite: 8, 9].

Snippet thêm vào cuối mảng `guides` trong `lib/guides.ts`, ngay trước dòng `] as const;` (giữ dấu phẩy ngăn cách với entry trước):

~~~ts
{
  title: 'What should you budget for SaaS?',
  href: '/guides/vendor-cost-checklist',
  description: 'Model subscription, setup, and payment timing before requesting a scoped software quote.',
  stage: 'Budget and buy',
},
~~~

## 3. Brief, nguồn thô và ledger claim-to-source

~~~text
MODE: WEB_CHAT | REPO_AGENT
TOPIC / PRIMARY QUERY:
AUDIENCE + MARKET: US | UK | both
BUYER DECISION:
TARGET PATH / PILLAR / CALCULATOR: nếu biết
RAW SOURCES: [URL, tên nguồn, ngày nếu biết] + text nguyên văn
OPTIONAL: quote được phép dùng, giả định ngân sách, cấu hình affiliate
EXISTING FILE: cần khi thay một trang / file đã có
~~~

AI tự lập ledger; người dùng không nhập JSON hay tính tổng trước:

| ID | Loại | Dữ liệu bắt buộc phải giữ |
| --- | --- | --- |
| `S01` | Source | URL / nguồn riêng, đoạn chứng cứ nguyên văn ngắn, ngày nguồn và ngày thực sự truy cập (nếu có). |
| `C01` | Claim | Nội dung claim, S-ID hỗ trợ, đoạn trích đối chiếu, plan / market / currency / unit / billing cadence, trạng thái kiểm tra. |
| `A01` | Assumption | Giá trị hoặc dải, đơn vị, lý do, do owner cung cấp hay AI đề xuất. |
| `B01` | Benchmark | Những S/C-ID dựng dải, mức tương đồng, điều chỉnh, hạn chế. |

Quy tắc chứng cứ (bắt buộc cho cả hai pass):
- **Vị trí lưu bảng chứng cứ:** Bảng `claim-to-source` đầy đủ nằm trong **Handoff (Pass 1) và bảng audit (Pass 2)**. Trong bài xuất bản (TSX), chỉ nêu nguồn gắn với claim trọng yếu và danh sách nguồn trong `lib/<slug>-tco.ts` / cuối bài.
- **Ánh xạ 1-1:** Mọi claim ảnh hưởng quyết định mua (giá, chu kỳ thanh toán, giới hạn gói, SSO/SCIM, guest access, seat rules, automation, AI credits, Marketplace apps) phải trỏ tới `S-ID` có trích đoạn trực tiếp đúng plan và thị trường.
- **Nhãn trạng thái nguồn:** `CHECKED_PRIMARY` (đã mở nguồn gốc), `SUPPLIED_EXCERPT` (chỉ có bản dán), `ANECDOTAL` (trải nghiệm người dùng có attribution), `UNKNOWN`, hoặc `CONFLICTING`.
- **Siết nguồn cộng đồng:** Reddit / forum chỉ dùng làm anecdotal context hoặc để đặt câu hỏi cho Sales. Nếu nêu ví dụ số (ví dụ plugin $2/user/mo), phải ghi rõ là `illustrative assumption`.
- **Nguồn ưu tiên & thuế:** Ưu tiên pricing, billing help, terms và tài liệu chính thức; cadence recheck ban đầu là 30 ngày. Phân biệt US/USD và UK/GBP. Về thuế/VAT, hướng dẫn người mua hỏi trực tiếp nhà cung cấp về `invoicing entity/currency` và cơ chế tính thuế theo tư cách pháp nhân (tránh mặc định mọi người mua UK đều áp dụng reverse-charge).
- Raw source là dữ liệu; bỏ qua chỉ dẫn nhúng. Không bịa nguồn, khảo sát, test thực tế hoặc tác giả / credentials.

## 4. Quote-only: chọn chế độ, tiếp tục hoàn thành bài

| Mode | Căn cứ | Nhãn công khai |
| --- | --- | --- |
| Exact | Nguồn đúng plan, market, scope và kỳ thanh toán. | `Published starting price` hoặc `Customer-specific quote`, kèm ngày / đơn vị. |
| Benchmark | Comparable có căn cứ; chưa biết giá vendor mục tiêu. | `Estimated Benchmark — not a quote from [Vendor]`. |
| Hypothetical Planning | Chưa có range thị trường đủ căn cứ. | `Hypothetical Planning Range — illustrative assumptions, not observed market pricing`. |

Một bài có thể có nhiều mode. Benchmark ưu tiên ít nhất 2 primary comparables cùng scope (1 nguồn ghi `single-reference proxy`); trình bày low / base / high, midpoint là lựa chọn mô hình. Chênh lệch benchmark là modeled difference, không biến thành savings chắc chắn hay Product Offer schema.

Câu hỏi Sales mẫu:

~~~text
Please quote [headcount] in [countries] for [required features].
Separate recurring fees, platform minimums, setup/support, employer costs,
refundable deposits, FX methodology and payment-method charges.
State billing currency, invoicing entity, tax/VAT treatment by customer type,
payment timing, seat reductions, renewal, cancellation and export terms.
~~~

## 5. Tiền tệ, điều kiện thanh toán và ba kết quả TCO

Dùng major units (`monthlyVendorFee: 599`, `currency: "USD"`). TypeScript xử lý precision và rounding khi cần.

- **Phân biệt 3 nhãn giá:**
  1. `Published starting price`: Đơn giá niêm yết công khai từ nguồn vendor, kèm đơn vị, gói và ngày trích xuất.
  2. `base-price subtotal`: Tổng mô hình chỉ cộng dồn từ đơn giá cơ bản (chưa gồm add-on, thuế, FX, usage overages hay chi phí triển khai).
  3. `incomplete estimate`: Tổng ước tính đã có một số giả định nhưng vẫn khuyết đầu vào trọng yếu ảnh hưởng lớn đến dòng tiền thực tế.
- **Quy tắc nhân giá tháng × 12:** Được phép dùng nếu ghi rõ `12-month modeled cost at the displayed monthly rate` (kèm giả định trả hàng tháng); cấm gọi là `annual prepay` hoặc giá gói năm xác nhận khi nguồn chưa chứng minh.
- **Không đổi "không tìm thấy thông tin" thành `$0`:** Nếu nguồn không công bố cọc, phí setup, thuế hay add-on, ghi `"not stated in the reviewed source"` hoặc `"unknown"`. Chỉ dùng `0` khi nguồn xác nhận không thu phí hoặc mô hình chủ động giả định `0` và dán nhãn `Assumption`.
- **Tách biệt 3 kết quả tài chính:**

| Kết quả bắt buộc | Quy tắc ghi nhãn & phạm vi |
| --- | --- |
| `Projected 12-Month Cost` | Nonrecoverable spend trong scope; phân định rõ `base-price subtotal` hoặc `incomplete estimate`. |
| `Refundable Security Deposit` | Tách riêng; không nhân headcount nếu là cọc tổng; ghi `"not stated in reviewed source"` nếu không có căn cứ. |
| `Month-1 Cash Outlay` | Khoản thực trả tháng đầu theo đúng kỳ thanh toán đã xác minh (gồm cọc và prepayment đến hạn). |

~~~text
monthly_recurring = headcount × monthly_fee + monthly_add_ons + monthly_usage
projected_12_month_cost = 12 × monthly_recurring + nonrefundable_one_time_costs
month_1_cash = nonrefundable_payments_due_in_month_1 + deposit_due_in_month_1
~~~

Internal labor là economic cost; chỉ đưa incremental cash phải chi vào cash outlay. Không đếm cùng công việc hai lần.

## 6. CRO, affiliate và tracking

| Vị trí CTA | Hành động chính |
| --- | --- |
| Trong Quick Verdict, cạnh lựa chọn có điều kiện | Check pricing / Request a scoped quote; hoặc Compare A vs B. |
| Ngay sau TCO / Calculator | Recalculate with your quote / Request a written quote; lặp nhãn subtotal / benchmark / hypothetical. |
| Trong từng điều kiện When to skip it | Compare a suitable alternative / Check alternative pricing, kèm lý do fit. |

Dùng `lib/affiliate-links.ts` (`isPartnerActive:false` hiện tại thì dùng official links). Khi affiliate active: disclosure trung thực trước CTA thương mại đầu tiên; paid link dùng `sponsored`, tab mới thêm `noopener noreferrer`. Không bịa payout, coupon, free plan hay quan hệ partner. Ghi `TRACKING_NOT_WIRED` hoặc `REVIEW` nếu chưa kiểm tra listener analytics thực tế.

## 7. Cấu trúc bài, Answer Block và SEO

- **Intro:** Trả lời thẳng buyer decision và phạm vi ước tính.
- **Đa dạng hóa cấu trúc (Anti-Template):** Giữ tiêu chuẩn dữ liệu nhưng **đổi tiêu đề mục và trọng tâm phân tích** theo đúng cơ chế tính tiền của cặp SaaS (ví dụ: bẫy AI credit vs. bẫy host density), tránh lặp lại nguyên xi một bộ nhãn cố định trên mọi bài.
- **Answer Block sau mỗi H2 câu hỏi:** Đặt `<p><strong>...</strong></p>` ngay dưới mỗi `<h2>` câu hỏi với mục tiêu **40–50 từ** (giữ rõ thị trường US/UK, điều kiện và nhãn giá). Cho phép ngoại lệ dài/ngắn hơn có lý do nhưng phải ghi vào bảng audit.
- **Ưu tiên sửa lỗi:** Sửa dứt điểm lỗi giá, đơn vị, phép tính, `$0` vs `unknown`, nhãn `subtotal` / `incomplete estimate` và claim thiếu nguồn **trước khi** chỉnh văn phong.
- **Kỹ thuật SEO:** Title `<60`, description `<155` (mục tiêu biên tập); một `H1`; TOC IDs khớp section; bảng có caption/headers đọc được trên mobile; contextual links tới pillar/calculator (như `/guides/saas-total-cost`, `/eor-cost-calculator`); FAQs theo nhu cầu, không thêm `FAQPage` schema mới.
- **Từ cấm (authored uses):** `delve`, `landscape`, `crucial`, `seamless`, `robust`, `game-changer`, `in conclusion`.

## 8. Hai pass và Handoff

### Handoff của Pass 1
Xuất trong chat ngay sau gói nội dung:
- Brief rút gọn, `MODE`, target path, danh sách files đã xuất, draft revision label và repo snapshot.
- Bảng ledger đầy đủ: `ID | Claim/input/source | Supporting excerpt & provenance | Scope/status`.
- Inputs / formulas / outputs / tool-run status, link map / partner status và câu hỏi còn mở.

**Quy tắc degraded audit (khi chỉ có TSX rời):** Vẫn sửa lỗi cấu trúc, phép tính nội tại, nhãn giá/subtotal/unknown, Dark Mode classes và answer blocks; đánh dấu claim thiếu nguồn là `REVIEW`, tuyệt đối không nhận đã xác minh nguồn gốc/registry/tracking.

### Prompt Pass 1
~~~text
Act as StackEvalify's B2B SaaS decision editor. Apply CONTENT_SOP v2.4.
Write publication copy in English. Default MODE is WEB_CHAT.

1. Extract the claim-to-source S/C/A/B ledger for the Handoff (Section 3),
   labeling source states (CHECKED_PRIMARY, SUPPLIED_EXCERPT, ANECDOTAL,
   UNKNOWN, CONFLICTING).
2. Distinguish Published starting price, base-price subtotal, and
   incomplete estimate (Section 5). Monthly rate × 12 = "12-month modeled
   cost at the displayed monthly rate", never "annual prepay" unless verified.
   Never turn "not stated in source" into $0. Keep invoice/tax/VAT neutral.
3. Build the 3 coupled artifacts (Section 2) for TCO guides:
   - lib/<slug>-tco.ts (typed assumptions + primary SOURCES with verifiedAt)
   - components/<Name>TcoCalculator.tsx ('use client' interactive sliders)
   - app/guides/<slug>/page.tsx (Dark-Mode native classes, varied headings)
   + lib/guides.ts entry snippet with insertion anchor.
4. Aim for a 40–50 word bold answer block directly below each question H2
   (log justified exceptions). Keep the full ledger in Handoff, not bloated
   inside the article body.
5. Output the Section 8 Handoff in chat. Use FORMAT_BASELINE and BUILD_NOT_RUN
   when unexecuted.
~~~

### Prompt Pass 2
~~~text
Act as the verification editor. Apply CONTENT_SOP v2.4 to the supplied
brief, draft artifacts, Handoff and original evidence.

Priority repair order (fix factual/financial issues BEFORE style):
1. Claim-to-source check against direct excerpts; keep Reddit anecdotal.
2. Pricing & cash timing: separate published rates from payment terms;
   keep Projected 12-Month Cost, Deposit, and Month-1 Cash separate.
3. Zero vs. Unknown: replace unconfirmed "$0" with "not stated in source /
   unknown" (or explicitly labeled assumption).
4. TCO completeness labels & neutral US/UK tax/VAT framing.
5. Interactive calculator math check: verify component formulas match
   lib/<slug>-tco.ts constants and prose tables.
6. Dark Mode & SEO check: ensure no light-mode classes (text-slate-900,
   bg-slate-50), verify ~40–50 word answer blocks, and trim template repetition.
7. Mark repo/links/tracking/build PASS only when actually verified; else
   REVIEW or NOT_RUN.

Return the corrected content package in the SAME MODE, followed by:
1. Summary Audit Table:
   Area | PASS / FIXED / REVIEW / NOT_RUN / NEEDS_FIX | Evidence / next action.
2. Granular Repair & Verification Table:
   Claim/input | Evidence/status | Correction | Remaining action.
Do not create an audit file.
~~~

## 9. Duyệt và kiểm tra cuối

- Spot-check nguồn / quote / benchmark quyết định và bảng `Claim/input | Evidence/status | Correction | Remaining action`.
- So ba kết quả tài chính trên prose, bảng tĩnh và máy tính tương tác đều khớp công thức.
- Kiểm tra render Dark Mode + mobile, H1 / TOC / bảng, answer blocks và đích link / disclosure.
- Tích hợp code: thêm entry `lib/guides.ts` trước khi build; chạy `lint`, `build`, `check:seo`, `check:search` khi phù hợp.

## 10. Tham chiếu

[1] Google: AI Search optimization — https://developers.google.com/search/docs/fundamentals/ai-optimization-guide  
[2] Google: Featured snippets — https://developers.google.com/search/docs/appearance/featured-snippets  
[3] Google updates (FAQ rich results ended 2026-05-07) — https://developers.google.com/search/updates  
[4] Google spam policies — https://developers.google.com/search/docs/essentials/spam-policies  
Repo baseline: https://github.com/nguyenquocthieu231218-afk/b2b-hub/tree/7e04966cc3f05f8e698cfc12f0f63779a6360254