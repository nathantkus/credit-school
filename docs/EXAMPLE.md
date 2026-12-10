# The running example: Quillbay

Quillbay is fictional. The Software school and the AI school both use it wherever a lesson needs a real system to point at. Its numbers are fixed. Never change or contradict them. Where a lesson needs a number that is not here, work it out from these or build a small labelled example of your own.

## What it is

Quillbay is a web app that accounting firms use to collect tax and bookkeeping documents from their clients. A firm sends each client a checklist. The client uploads files through a portal. Quillbay reads every file with an AI model: it names the document (W-2, 1099, bank statement, receipt, K-1 and so on), pulls out the key fields, ticks the item off the checklist, and tells the accountant what is still missing.

Two kinds of user: **staff** (accountants at the firm, who pay) and **clients** (the firm's customers, who upload).

Price: $40 per staff user per month. Clients are free.

## People

| Who | Role |
|---|---|
| Maya Okafor | Co-founder and chief executive. A former accountant. Not an engineer |
| Ben Tran | Co-founder, runs product and sales. Not an engineer |
| Priya Nair | First engineer, later head of engineering |
| Alder & Finch CPAs | A customer: an accounting firm with 12 staff |
| Sam Rivera | A client of Alder & Finch: owns a restaurant, uploads documents from a phone |
| Dale Whitcombe | Information security officer at Harlow Regional Bank, a prospect at the third size (the bank's own tax group wants to use Quillbay) |

## Three sizes

| | First customers | Growing | At scale |
|---|---|---|---|
| When | Month 3 | Month 18 | Year 4 |
| Firms | 5 | 150 | 2,500 |
| Staff users (paying) | 40 | 1,200 | 20,000 |
| Client users | 600 | 30,000 | 600,000 |
| Revenue a month | $1,600 | $48,000 | $800,000 |
| Documents read in a normal month | 3,000 | 180,000 | 3,600,000 |
| Documents read in the peak month (March) | 12,000 | 720,000 | 12,000,000 |
| Requests a second, normal working hour | under 1 | 10 | 160 |
| Requests a second, peak | 3 | 50 | 800 |
| New file storage a month | 3 GB | 180 GB | 3.6 TB |
| Files stored in total | 9 GB | 1.5 TB | 80 TB |
| Team | 2 founders, 1 contract engineer | 6 people, 4 of them engineers | 35 people, 22 of them engineers |
| Cloud bill a month | $150 | $2,400 | $48,000 |
| AI model bill in a normal month | $90 | $5,400 | $90,000 |
| Uptime target | none written | 99.9% | 99.95% |
| Security proof | a short security page | SOC 2 Type I | SOC 2 Type II, yearly penetration test, single sign-on |

The peak month is four times a normal month until the third size, where it is about 3.3 times.

Averages that hold at every size: a document is 4 pages and 1 MB. A staff user makes about 200 requests in a working day. An active client makes about 10. About one client in ten is active on a given day. A working day is 8 hours, and the peak second is about 5 times the average working second.

## The system at each size

**First customers.** Quillbay launched in January, so month 3 is its first March. The first-size column describes those first months: a normal month (January, February, April) is 3,000 documents, and March, the third month, is the 12,000 peak. The planned peak of 3 requests a second is a round planning figure with margin, not five times the computed average. One app server on a small-team platform, one managed Postgres database, one object storage bucket for files, the AI provider's API called directly, email through a mail service. Since the March slowdown (see the stories at the end), reading a document happens in a background job so the upload returns at once. The first-size system is always drawn with that background worker in place.

**Growing.** Two app servers behind a load balancer. Managed Postgres with one read replica and daily backups with point-in-time recovery. Object storage. A job queue with 3 workers (12 in March) for AI reading. Error tracking, uptime monitoring, a staging environment, an automated delivery pipeline that ships about 5 times a day.

**At scale.** Two availability zones. 6 to 40 app servers with autoscaling. Postgres primary with 2 read replicas. A cache. A content delivery network. A search service. 20 to 200 queue workers. Customer data separated by a tenant id on every row, with the 30 largest firms on their own databases. Single sign-on for large firms. An on-call rotation.

## The AI feature: the document reader

- Input: one uploaded file, 4 pages on average, as page images plus any text layer.
- Steps: classify the document, extract its fields into a fixed schema, check the fields (totals add up, the year is right, the name matches the client), match it to a checklist item, flag anything uncertain for a person.
- Tokens for one document: about 8,000 in and 400 out.
- Example prices used for the fixed bills above: $3 per million input tokens and $15 per million output tokens, which is $0.024 plus $0.006, so $0.03 a document at the first two sizes and $0.025 at the third after caching and batch discounts. These are example prices for the arithmetic. For real current prices use `docs/research/ai-engineering.md`.
- Quality bar: 97% of fields right, measured on a test set of 400 labelled documents. Below 90% confidence on a field, a staff user is asked to confirm it.
- Other AI features: a drafted reminder message to the client about what is missing, and a question box where staff ask about a client's file ("did we get all four quarterly statements?").

## Things that happened (use as stories)

- **The March slowdown (month 3, the first March).** At launch, uploads were read inside the web request. In the first week of March, requests piled up and the site timed out. The fix, made that week, was a background job and a job queue.
- **The deleted table (month 9).** An engineer ran a cleanup script against production instead of staging. Point-in-time recovery brought the data back with 4 minutes of data lost and 50 minutes of downtime.
- **The first security questionnaire (month 14).** A 40-person firm sent 180 questions. Quillbay could not answer a third of them. This started the SOC 2 project.
- **The wrong total (month 20).** The reader pulled a prior-year figure from a two-year comparative statement. A cross-check on the tax year now catches it, and that document is in the test set.
- **The injected invoice (year 3).** An uploaded PDF contained hidden text telling the AI to mark every checklist item as received. The reader has no tool that can change the checklist on its own, so nothing happened, and the case is now in the test set.
