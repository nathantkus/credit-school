# Software, the internet, the cloud and scaling: checked facts, December 10, 2026

How to read this file: every bullet is one fact followed by its source and a date. "Read 2026-12-10" means the page was loaded that day and the number was on it. Prices are US dollars, list price, before tax and discounts. Monthly prices worked out from an hourly rate use 730 hours a month and say so. Lines that start with "Lesson:" are my reading of a case, not a quote. Anything I could not open or pin down is in "Not confirmed" at the end.

## 1. The internet and the web in numbers

### Latency: memory, disk, network

The classic table is credited to Jeff Dean of Google and came from Peter Norvig's site; the widely copied version is a GitHub gist whose hardware rows date from about 2012. A newer, measured set is kept in the "napkin-math" repository.

| Operation | Classic figure (about 2012) | Measured figure (late 2026) |
|---|---|---|
| Read from main memory | 100 nanoseconds | 150 nanoseconds (random read, 64 bytes) |
| Random read from SSD | 150 microseconds (4 KB) | 200 microseconds (8 KB) |
| Read 1 MB in a row from memory | 250 microseconds | not listed |
| Read 1 MB in a row from SSD | 1 millisecond | not listed |
| Spinning disk seek | 10 milliseconds | not listed |
| Round trip inside one data center or zone | 0.5 milliseconds | 0.25 milliseconds |
| Round trip between zones in one region | not listed | 1 millisecond |
| Round trip across one continent | not listed | 50 milliseconds |
| Round trip across the Atlantic | 150 milliseconds (California to Netherlands and back) | 100 milliseconds |
| Round trip US to Singapore | not listed | 200 milliseconds |

- The classic table lists a main memory reference at 100 nanoseconds, a random 4 KB SSD read at 150,000 nanoseconds, a same data center round trip at 500,000 nanoseconds, a disk seek at 10,000,000 nanoseconds and a California to Netherlands to California packet at 150,000,000 nanoseconds. (https://gist.github.com/jboner/2841832, read 2026-12-10; hardware rows dated about 2012 on the page)
- The same gist now carries rows labelled 2026 for large language models: about 20 milliseconds to generate one token on a frontier model, about 1 second to the first token, and about 3 seconds for a short reply of about 100 tokens. (https://gist.github.com/jboner/2841832, read 2026-12-10)
- The napkin-math table, measured in October and November 2026, gives 150 nanoseconds for a random memory read, 200 microseconds for a random 8 KB SSD read, 250 microseconds for a same zone network round trip, 1 millisecond across zones in one region, 50 milliseconds across one continent, 100 milliseconds across the Atlantic and 200 milliseconds between the US and Singapore. (https://github.com/sirupsen/napkin-math, read 2026-12-10)
- The same table puts a database query by primary key on MySQL or Postgres at about 40 microseconds of server work plus one network round trip, and a cache read from Redis or Memcached at about 25 microseconds plus one round trip. (https://github.com/sirupsen/napkin-math, read 2026-12-10)
- The same table puts the processor work of a TLS 1.3 handshake at about 300 microseconds plus one network round trip, and of a TCP connect at about 10 microseconds plus one round trip. (https://github.com/sirupsen/napkin-math, read 2026-12-10)
- The TLS 1.3 standard describes a "1-RTT handshake" (one round trip) and a 0-RTT mode that saves a round trip at connection setup for returning visitors. (https://www.rfc-editor.org/rfc/rfc8446.html, August 2018)

### Latency between cloud regions (measured)

- A public latency grid for AWS showed these one-way readings from us-east-1 (Virginia): 2.14 ms to itself, 13.62 ms to us-east-2 (Ohio), 68.08 ms to us-west-2 (Oregon), 69.34 ms to eu-west-1 (Ireland), 92.98 ms to eu-central-1 (Frankfurt), 149.62 ms to Tokyo, 198.07 ms to Mumbai and 205.73 ms to Sydney. (https://www.cloudping.co/, read 2026-12-10; the page did not show which percentile or time window was selected)

### DNS lookup and TLS setup as seen by real pages

- In the 2025 Web Almanac's lab crawl, the median DNS lookup for an HTML page took 52 ms on desktop and 176 ms on mobile when the page was served by a CDN, against 129 ms and 217 ms when served straight from the origin server. (https://almanac.httparchive.org/en/2025/cdn, 2025 edition, read 2026-12-10)
- In the same crawl, median TLS negotiation for HTML took 57 ms on desktop through a CDN against 177 ms from the origin, and 183 ms on mobile through a CDN against 302 ms from the origin. (https://almanac.httparchive.org/en/2025/cdn, 2025 edition, read 2026-12-10)
- At the 90th percentile the gap is wider: 89 ms through a CDN against 277 ms from the origin on desktop, and 216 ms against 416 ms on mobile. (https://almanac.httparchive.org/en/2025/cdn, 2025 edition, read 2026-12-10)

### HTTP versions in use

- Across Cloudflare's network in 2025, HTTP/2 carried 50% of requests, HTTP/1.x carried 29% and HTTP/3 carried 21%. (https://blog.cloudflare.com/radar-2025-year-in-review/, data January 1 to December 2, 2025)
- By count of websites instead of requests, W3Techs reports HTTP/3 on 41.6% of all websites and HTTP/2 on 35.0% in December 2026. (https://w3techs.com/technologies/details/ce-http3 and https://w3techs.com/technologies/details/ce-http2, read 2026-12-10)
- HTTP/3 was published as RFC 9114 in June 2022 and carries HTTP over the QUIC transport instead of TCP. (https://www.rfc-editor.org/rfc/rfc9114.html, June 2022)
- On mobile HTML requests served by a CDN, 29% used HTTP/3, 69% HTTP/2 and 2% HTTP/1.1, while origin servers showed 0% HTTP/3 and 79% HTTP/2. (https://almanac.httparchive.org/en/2025/cdn, 2025 edition, read 2026-12-10)
- Cloudflare measured 19% growth in global internet traffic in 2025, 43% of requests from mobile devices, and AI bots at an average of 4.2% of HTML requests. (https://blog.cloudflare.com/radar-2025-year-in-review/, data January 1 to December 2, 2025)

### How a CDN changes load time

- A CDN serves 71% of requests on the top 1,000 sites but only 35% on the top 10 million, so use rises with site size. (https://almanac.httparchive.org/en/2025/cdn, 2025 edition, read 2026-12-10)
- For HTML requests that go through a CDN, Cloudflare serves 58%, Google 21%, Amazon CloudFront 7% and Fastly 5%. (https://almanac.httparchive.org/en/2025/cdn, 2025 edition, read 2026-12-10)
- The connection setup numbers above are the cleanest measured CDN effect: median desktop TLS setup falls from 177 ms to 57 ms, about one third of the origin figure. (https://almanac.httparchive.org/en/2025/cdn, 2025 edition, read 2026-12-10)
- The Almanac warns that these timings come from simulated Chrome connections under controlled conditions and may not match real users. (https://almanac.httparchive.org/en/2025/cdn, 2025 edition, read 2026-12-10)

### Speed and conversion: the named studies

- "Milliseconds Make Millions" by Deloitte Ireland, commissioned by Google and published March 24, 2020, studied mobile sites of retail, travel, luxury and lead generation brands in Europe and the US over four weeks. (https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html, March 24, 2020)
- That study found that a 0.1 second gain in mobile site speed went with 8.4% more retail conversions and 9.2% higher average order value. (https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html, March 24, 2020)
- In the same study, travel conversions rose 10.1%, luxury page views per session rose 8.6%, and lead generation bounce rate on information pages improved 8.3% for the same 0.1 second gain. (https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html, March 24, 2020)
- Akamai's "State of Online Retail Performance" (Spring 2017) reported that a 100 millisecond delay in load time can cut conversion rates by up to 7%, and a two second delay raised bounce rates by up to 103%. (https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report, April 2017; read in search results on 2026-12-10, page itself not opened)
- Google's Core Web Vitals set the "good" bar at a Largest Contentful Paint within 2.5 seconds, an Interaction to Next Paint of 200 ms or less and a Cumulative Layout Shift of 0.1 or less, each measured at the 75th percentile of page loads. (https://web.dev/articles/vitals, read 2026-12-10)

## 2. The cloud market now

### Market share

- In the third quarter of 2026, Amazon held 26% of worldwide cloud infrastructure services, Microsoft 19% and Google 16%, per Synergy Research Group data published by TechInsights. (https://techinsights.com/blog/global-cloud-market-q3-2026-growth, October 30, 2026)
- Enterprise spending on cloud infrastructure services in that quarter was an estimated $167.7 billion, up 55% from a year earlier. (https://techinsights.com/blog/global-cloud-market-q3-2026-growth, October 30, 2026)
- One year earlier, in the third quarter of 2025, the shares were Amazon 29%, Microsoft 20% and Google 13% on quarterly revenue of $106.9 billion, up 28%. (https://www.srgresearch.com/articles/cloud-market-growth-rate-rises-again-in-q3-biggest-ever-sequential-increase, October 31, 2025)
- So in one year Amazon lost three points, Microsoft lost one and Google gained three, while the big three together slipped from 62% to 61%. (arithmetic on the two sources above)
- The Q3 2026 note names Oracle among the fastest growing second tier providers and lists CoreWeave, Crusoe, Nebius, Fluidstack, Together AI and Nscale as fast growing "neoclouds", without giving their shares. (https://techinsights.com/blog/global-cloud-market-q3-2026-growth, October 30, 2026)
- By a different measure, share of developers who used each platform in the past year, the 2025 Stack Overflow survey had AWS at 43.3%, Microsoft Azure at 26.3%, Google Cloud at 24.6%, Cloudflare at 20.1%, Firebase at 13.1% and DigitalOcean at 10.7%. (https://survey.stackoverflow.co/2025/technology, 2025 edition, read 2026-12-10)

### Regions and availability zones

- AWS lists 39 geographic Regions and 124 Availability Zones, with 2 more Regions (Saudi Arabia and Chile) and 7 more zones announced. (https://aws.amazon.com/about-aws/global-infrastructure/, read 2026-12-10)
- AWS says each Region consists of at least three independent, physically separate Availability Zones. (https://aws.amazon.com/about-aws/global-infrastructure/, read 2026-12-10)
- AWS defines an Availability Zone as one or more discrete data centers with independent and redundant power, networking and connectivity inside a Region. (https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html, read 2026-12-10)
- Zones in one Region sit up to 60 miles (about 100 km) apart, far enough to avoid shared disasters and close enough for synchronous replication at single digit millisecond latency. (https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html, read 2026-12-10)
- Each Region is designed to be isolated from the others, and AWS does not copy your resources across Regions unless you set that up. (https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html, read 2026-12-10)

### Published uptime commitments (SLAs)

- Amazon EC2 commits to 99.5% monthly uptime for a single virtual machine (the Instance-Level SLA). (https://aws.amazon.com/compute/sla/, last updated May 25, 2022)
- Amazon EC2 commits to 99.99% monthly uptime at Region level, the commitment that covers a multi-zone setup. (https://aws.amazon.com/compute/sla/, last updated May 25, 2022)
- If EC2 misses 99.99% the customer gets a 10% service credit, 30% below 99.0% and 100% below 95.0%, so the SLA pays in credits and not in cash for lost business. (https://aws.amazon.com/compute/sla/, last updated May 25, 2022)
- Amazon RDS (managed databases) commits to 99.95% for Multi-AZ deployments and 99.5% for a single database instance. (https://aws.amazon.com/rds/sla/, last updated January 22, 2024)
- Amazon S3 Standard is designed for 99.999999999% (eleven nines) durability and 99.99% availability, carries a 99.9% availability SLA, and stores data across at least three Availability Zones by default. (https://aws.amazon.com/s3/storage-classes/, read 2026-12-10)
- Durability (will my file still exist) and availability (can I reach it right now) are separate promises: S3's durability design is eleven nines while its availability SLA is three nines. (https://aws.amazon.com/s3/storage-classes/, read 2026-12-10)
- Using the downtime table in section 7, 99.5% allows 1.83 days of downtime a year, 99.95% allows 4.38 hours and 99.99% allows 52.6 minutes. (https://sre.google/sre-book/availability-table/, read 2026-12-10)

### The shared responsibility model

- AWS states it is responsible for "security of the cloud": the hardware, software, networking and facilities that run its services. (https://aws.amazon.com/compliance/shared-responsibility-model/, read 2026-12-10)
- The customer is responsible for "security in the cloud", and how much depends on the service chosen. (https://aws.amazon.com/compliance/shared-responsibility-model/, read 2026-12-10)
- On a plain virtual machine (EC2) the customer manages the guest operating system, its updates and patches, the installed software and the firewall rules (security groups). (https://aws.amazon.com/compliance/shared-responsibility-model/, read 2026-12-10)
- On managed services such as S3 and DynamoDB, AWS also runs the operating system and platform, and the customer manages its data, encryption options and access permissions. (https://aws.amazon.com/compliance/shared-responsibility-model/, read 2026-12-10)

## 3. Cloud prices as they stand now

All AWS figures are on-demand list prices for US East (N. Virginia), Linux, read on 2026-12-10 from the price data files that the AWS pricing pages load. Storage, backups and data transfer are extra unless stated.

### Virtual machines (Amazon EC2)

- A t3.micro (2 vCPU, 1 GiB memory) costs $0.0104 an hour, about $7.59 a month. (https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/ec2/USD/current/ec2-ondemand-without-sec-sel/US%20East%20(N.%20Virginia)/Linux/index.json, data file dated 2026-12-09; human page https://aws.amazon.com/ec2/pricing/on-demand/)
- A t3.small (2 vCPU, 2 GiB) costs $0.0208 an hour, about $15.18 a month. (same EC2 data file, dated 2026-12-09)
- A t3.medium (2 vCPU, 4 GiB) costs $0.0416 an hour, about $30.37 a month. (same EC2 data file, dated 2026-12-09)
- An m7i.large (2 vCPU, 8 GiB), a common mid-size general purpose machine, costs $0.1008 an hour, about $73.58 a month. (same EC2 data file, dated 2026-12-09)
- The Arm version m7g.large (2 vCPU, 8 GiB) costs $0.0816 an hour, about $59.57 a month, roughly 19% less than m7i.large. (same EC2 data file, dated 2026-12-09)
- An m7i.xlarge (4 vCPU, 16 GiB) costs $0.2016 an hour, about $147.17 a month. (same EC2 data file, dated 2026-12-09)

### Managed Postgres (Amazon RDS for PostgreSQL)

- A db.t4g.micro (2 vCPU, 1 GiB) costs $0.016 an hour in one zone, about $11.68 a month. (https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/rds/USD/current/rds-postgresql-ondemand.json, data file dated 2026-12-08; human page https://aws.amazon.com/rds/postgresql/pricing/)
- A db.t4g.medium (2 vCPU, 4 GiB) costs $0.065 an hour in one zone, about $47.45 a month, and $0.129 an hour as Multi-AZ, about $94.17 a month. (same RDS data file, dated 2026-12-08)
- A db.m7g.large (2 vCPU, 8 GiB) costs $0.168 an hour in one zone, about $122.64 a month, and $0.337 an hour as Multi-AZ, about $246.01 a month. (same RDS data file, dated 2026-12-08)
- Multi-AZ, the setup behind the 99.95% SLA, costs about twice the single zone price at every size checked. (same RDS data file, dated 2026-12-08)
- A managed database costs about twice the bare virtual machine of similar size: db.m7g.large at $0.168 an hour against m7g.large at $0.0816. (the EC2 and RDS data files above)

### Object storage, data transfer, serverless, load balancer, GPU

- Amazon S3 Standard storage costs $0.023 per GB a month for the first 50 TB, $0.022 for the next 450 TB and $0.021 above 500 TB. (https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/s3/USD/current/s3.json, data file dated 2026-12-10; human page https://aws.amazon.com/s3/pricing/)
- So 1 TB (1,000 GB) of files in S3 Standard costs about $23 a month to store. (arithmetic on the S3 price above)
- Data transfer out from AWS to the internet is free for the first 100 GB a month across all services, then $0.09 per GB for the next 10 TB, $0.085 for the next 40 TB, $0.07 for the next 100 TB and $0.05 above 150 TB. (https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/datatransfer/USD/current/datatransfer.json, data file dated 2026-11-19; free 100 GB from https://aws.amazon.com/s3/pricing/, read 2026-12-10)
- Data transfer into AWS from the internet costs $0.00 per GB. (same data transfer file, dated 2026-11-19)
- So sending 1 TB out to users costs about $81 (900 GB at $0.09), which is more than three times the $23 it costs to store that 1 TB for a month. (arithmetic on the prices above)
- AWS Lambda costs $0.20 per 1 million requests plus $0.0000166667 per GB-second of run time on x86, with 1 million requests and 400,000 GB-seconds free each month. (https://aws.amazon.com/lambda/pricing/, read 2026-12-10)
- Worked example: 1 million requests that each run 200 ms with 512 MB of memory use 100,000 GB-seconds, which costs about $1.67 plus $0.20 for requests before the free tier. (arithmetic on the Lambda prices above)
- An Application Load Balancer costs $0.0225 an hour, about $16.43 a month, plus $0.008 per LCU-hour of traffic handled. (https://aws.amazon.com/elasticloadbalancing/pricing/, read 2026-12-10)
- A g6.xlarge GPU machine (one NVIDIA L4 with 24 GB, 4 vCPU, 16 GiB) costs $0.8048 an hour, about $587.50 a month if never switched off. (same EC2 data file, dated 2026-12-09; hardware from https://aws.amazon.com/ec2/instance-types/g6/, read 2026-12-10)
- A g5.xlarge GPU machine (4 vCPU, 16 GiB) costs $1.006 an hour and a g4dn.xlarge costs $0.526 an hour. (same EC2 data file, dated 2026-12-09)
- The large p5.48xlarge GPU machine (192 vCPU, 2,048 GiB) costs $55.04 an hour, about $40,179 a month if never switched off. (same EC2 data file, dated 2026-12-09)

### Rules of thumb from an independent table

- The napkin-math cost table gives these round figures for big cloud list prices: 1 vCPU about $30 a month ($20 on a one year commitment, $15 spot), 1 GB of memory about $2.50 a month, 1 GB of SSD about $0.15 a month, 1 GB of regional blob storage about $0.02 a month and 1 GB of internet egress about $0.10. (https://github.com/sirupsen/napkin-math, read 2026-12-10; the cost table carries no date)

### What small-team platforms cost

- AWS Lightsail sells fixed price Linux servers with a public IPv4 address at $5 a month (0.5 GB memory, 2 vCPU, 20 GB SSD, 1 TB transfer), $7 (1 GB), $12 (2 GB, 60 GB SSD, 3 TB transfer), $24 (4 GB), $44 (8 GB) and $84 (16 GB, 4 vCPU). (https://aws.amazon.com/lightsail/pricing/, read 2026-12-10)
- Lightsail managed databases cost $15 a month (1 GB memory, 40 GB SSD), $30 (2 GB), $60 (4 GB) and $115 (8 GB), with high availability versions at exactly double. (https://aws.amazon.com/lightsail/pricing/, read 2026-12-10)
- A Lightsail load balancer costs $18 a month, and Lightsail object storage starts at $1 a month for 5 GB with 25 GB of transfer. (https://aws.amazon.com/lightsail/pricing/, read 2026-12-10)
- Vercel has a free Hobby plan and a Pro plan at $20 a month per developer seat that includes $20 of usage credit and 1 TB of fast data transfer, then $0.15 per GB. (https://vercel.com/pricing, read 2026-12-10)
- Vercel Pro charges $0.60 per 1 million function invocations and from $0.128 per hour of active CPU. (https://vercel.com/pricing, read 2026-12-10)
- Render workspace plans are Hobby at $0, Pro at $25 a month and Scale at $499 a month, with compute billed on top. (https://render.com/pricing, read 2026-12-10)
- Render web services cost $7 a month (512 MB, under 1 CPU), $25 (2 GB, 1 CPU), $85 (4 GB, 2 CPU) and $175 (8 GB, 4 CPU), with a free 512 MB tier. (https://render.com/pricing, read 2026-12-10)
- Render Postgres costs $6 a month (256 MB), $19 (1 GB), $55 (4 GB, 1 CPU) and $100 (8 GB, 2 CPU), and bandwidth over the included amount is $0.15 per GB. (https://render.com/pricing, read 2026-12-10)
- Fly.io machines cost $2.19 a month for a shared-cpu-1x with 256 MB, $6.70 with 1 GB, $33.00 for a performance-1x with 2 GB and $66.00 for a performance-2x with 4 GB. (https://docs.fly.io/about/pricing, read 2026-12-10)
- Fly.io charges $0.15 per GB a month for volumes, $0.02 per GB for outbound data in North America and Europe, and $2 a month for a dedicated IPv4 address. (https://docs.fly.io/about/pricing, read 2026-12-10)
- Fly.io Managed Postgres runs from a $4 a month Developer plan and a $38 a month Basic plan (plus $0.28 per GB of storage) up to a $1,922 a month Performance plan. (https://docs.fly.io/about/pricing, read 2026-12-10)
- Railway plans are Free ($0 with $5 of monthly usage credit), Hobby ($5 a month with $5 of credit) and Pro ($20 a month per workspace with $20 of credit and unlimited seats). (https://railway.com/pricing, read 2026-12-10)
- Railway usage is billed at about $10 per GB of memory a month, $20 per vCPU a month, $0.15 per GB of volume a month and $0.05 per GB of egress. (https://railway.com/pricing, read 2026-12-10)
- Supabase has a Free plan (500 MB database, 50,000 monthly active users, 1 GB file storage, 5 GB egress; projects pause after one week idle), Pro from $25 a month and Team from $599 a month. (https://supabase.com/pricing, read 2026-12-10)
- Supabase Pro includes an 8 GB database, 100,000 monthly active users, 100 GB of file storage and 250 GB of egress, then charges $0.125 per GB of database, $0.00325 per extra user and $0.09 per GB of egress. (https://supabase.com/pricing, read 2026-12-10)
- Supabase compute sizes cost $10 a month (Micro, 1 GB), $15 (Small, 2 GB), $60 (Medium, 4 GB) and $110 (Large, 8 GB, 2 dedicated vCPU), and Pro includes $10 of compute credit. (https://supabase.com/pricing, read 2026-12-10)
- Cloudflare's website plans are Free at $0, Pro at $25 a month ($20 billed yearly) and Business at $250 a month ($200 billed yearly). (https://www.cloudflare.com/plans/network-cdn/, read 2026-12-10)
- Cloudflare Workers is free for 100,000 requests a day, and the paid plan has a $5 a month minimum with 10 million requests included, then $0.30 per extra million. (https://developers.cloudflare.com/workers/platform/pricing/, read 2026-12-10)
- Cloudflare R2 object storage lists $0.0185 per GB a month with free egress, 10 GB free each month, and a note that existing pay as you go accounts keep the old $0.015 rate until March 15, 2027. (https://developers.cloudflare.com/r2/pricing/, read 2026-12-10)
- The egress gap is the headline difference between object stores: R2 charges $0 per GB out while AWS charges $0.09 per GB after the first 100 GB. (the R2 page and the AWS data transfer file above)

## 4. Databases and storage

### The main kinds and the leading product of each

DB-Engines ranks 442 systems each month by a popularity score built from web mentions, search interest, job posts and similar signals. The descriptions of what each kind is for are plain definitions, not sourced figures.

- Relational databases store rows in tables with fixed columns and are the default for business records; Oracle leads DB-Engines at a score of 1,068.77, then MySQL at 812.88, Microsoft SQL Server at 689.65 and PostgreSQL at 689.23. (https://db-engines.com/en/ranking, December 2026)
- PostgreSQL is the only one of the top four whose score rose over the year (up 29.81 points) while Oracle fell 165.63. (https://db-engines.com/en/ranking, December 2026)
- Document databases store flexible JSON-like records; MongoDB leads the kind and ranks 5th overall at 366.21. (https://db-engines.com/en/ranking/document+store, December 2026)
- Key-value stores keep simple lookups in memory for caches, sessions and queues; Redis leads the kind and ranks 8th overall at 168.06, ahead of Amazon DynamoDB at 50.25. (https://db-engines.com/en/ranking/key-value+store, December 2026)
- Search engines index text for fast full-text search and log analysis; Elasticsearch leads the kind and ranks 12th overall at 87.83. (https://db-engines.com/en/ranking, December 2026)
- Vector databases store number lists (embeddings) so AI features can find similar items; among dedicated vector databases Pinecone leads at 9.10, then Milvus at 7.93 and Qdrant at 7.03, while general systems with vector features (Elasticsearch, OpenSearch) score higher. (https://db-engines.com/en/ranking/vector+dbms, December 2026)
- Data warehouses hold large volumes of history for analysis and reports; Snowflake ranks 6th overall at 216.53, Databricks 7th at 183.79 and Google BigQuery 19th at 46.76. (https://db-engines.com/en/ranking, December 2026)

### What developers actually use

- In the 2026 Stack Overflow Developer Survey, PostgreSQL was the most used database at 57.9%, then SQLite 42.1%, MySQL 35.1%, Redis 28.3%, Microsoft SQL Server 27.1%, MariaDB 20.3%, MongoDB 19.0%, Elasticsearch 14.8%, Oracle 9.4% and DynamoDB 9.3%. (https://survey.stackoverflow.co/2026/technology, results published October 6, 2026)
- The two rankings disagree on purpose: DB-Engines measures overall attention and puts Oracle first, while the developer survey measures hands-on use and puts PostgreSQL first with Oracle ninth. (the two sources above)

### Index, transaction, replica, backup

- Without an index the database "would have to scan the entire table, row by row" to find matches, while with one it "might only have to walk a few levels deep into a search tree". (https://www.postgresql.org/docs/current/indexes-intro.html, read 2026-12-10)
- The PostgreSQL manual compares an index to the alphabetical index at the back of a book. (https://www.postgresql.org/docs/current/indexes-intro.html, read 2026-12-10)
- Real-world indexes with millions of records have a tree depth of four or five, so a lookup among millions of rows touches four or five index pages instead of scanning every row. (https://use-the-index-luke.com/sql/anatomy/the-tree, Markus Winand, read 2026-12-10)
- Tree depth grows with the logarithm of the row count: in the book's teaching example with four entries per node, depth 10 already covers 1,048,576 entries. (https://use-the-index-luke.com/sql/anatomy/the-tree, read 2026-12-10)
- Indexes are not free: the database must keep each one in step with the table, which adds work to every insert, update and delete, so unused indexes should be removed. (https://www.postgresql.org/docs/current/indexes-intro.html, read 2026-12-10)
- A transaction "bundles multiple steps into a single, all-or-nothing operation", such as debiting one bank account and crediting another. (https://www.postgresql.org/docs/current/tutorial-transactions.html, read 2026-12-10)
- A transactional database logs all of a transaction's updates to permanent storage before reporting it complete, and other users cannot see half-finished changes. (https://www.postgresql.org/docs/current/tutorial-transactions.html, read 2026-12-10)
- A replica (standby server) continuously replays the primary's change log and is ready to take over if the primary fails; one that also answers read-only queries is called a hot standby. (https://www.postgresql.org/docs/current/warm-standby.html, read 2026-12-10)
- With the default asynchronous replication, a primary crash can lose transactions not yet copied, and "the amount of data loss is proportional to the replication delay at the time of failover". (https://www.postgresql.org/docs/current/warm-standby.html, read 2026-12-10)
- Synchronous replication waits for the standby to confirm each commit, which removes that loss window but adds at least one network round trip to every write. (https://www.postgresql.org/docs/current/warm-standby.html, read 2026-12-10)
- PostgreSQL names three different ways to back up: SQL dump, file system level backup, and continuous archiving with point-in-time recovery. (https://www.postgresql.org/docs/current/backup.html, read 2026-12-10)
- A replica is not a backup: a bad delete is copied to the replica within moments, which is what the GitLab case in section 7 shows. (https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/, February 10, 2017)

## 5. Scaling case studies

### Stack Overflow: a very large site on very few servers

- On February 9, 2016, Stack Overflow handled 209,420,973 HTTP requests, of which 66,294,789 were page loads, with 504,816,843 SQL queries. (https://nickcraver.com/blog/2016/02/17/stack-overflow-the-architecture-2016-edition/, February 17, 2016)
- It did so with 11 web servers (9 primary and 2 for development and meta sites), 4 Microsoft SQL Servers, 2 Redis servers, 3 Elasticsearch servers, 3 tag engine servers and 4 load balancers. (https://nickcraver.com/blog/2016/02/17/stack-overflow-the-architecture-2016-edition/, February 17, 2016)
- Question pages rendered in 22.71 ms on average and the home page in 11.80 ms. (https://nickcraver.com/blog/2016/02/17/stack-overflow-the-architecture-2016-edition/, February 17, 2016)
- Lesson: a well-tuned monolith on a relational database with a cache can serve hundreds of millions of requests a day; most startups never need more than this shape.

### Shopify: a modular monolith

- Shopify's core is a single Ruby on Rails application of over 2.8 million lines of Ruby and 500,000 commits, split into 37 components, with hundreds of developers working in it. (https://shopify.engineering/shopify-monolith, Philip Müller, September 16, 2020)
- Shopify splits a function out into its own service only for a clear reason, because turning one application into many services "increases the overall complexity". (https://shopify.engineering/shopify-monolith, September 16, 2020)
- Its examples of justified separate services are storefront rendering (read-only, very high traffic) and credit card vaulting (sensitive data). (https://shopify.engineering/shopify-monolith, September 16, 2020)
- Lesson: you can get clean team boundaries inside one codebase before paying the cost of many services.

### Instagram: tiny team, proven tools

- A December 2011 summary of Instagram's own engineering post reports growth to 14 million users in just over a year with 3 engineers, 100 or more EC2 instances and 150 million photos by August 2011. (https://highscalability.com/instagram-architecture-14-million-users-terabytes-of-photos/, December 6, 2011)
- Instagram's stated principles were to keep it very simple, not re-invent the wheel, and go with proven and solid technologies when you can. (https://instagram-engineering.com/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad, 2011; quoted from search results on 2026-12-10, page timed out when opened)
- Lesson: boring, well-known building blocks let a few people run a very large service.

### WhatsApp: users per engineer

- When Facebook bought WhatsApp in February 2014 it had over 450 million active users and 32 engineers, about 14 million active users per engineer. (https://sequoiacap.com/article/four-numbers-that-explain, Jim Goetz, February 19, 2014)
- That team handled 50 billion messages a day with over 99.9% uptime, charged $1 a year after a free first year, and spent $0 on marketing. (https://sequoiacap.com/article/four-numbers-that-explain, February 19, 2014)
- Lesson: a narrow product and a strict focus keep the system small enough for a small team.

### Amazon Prime Video: from microservices back to a monolith (2023)

- Prime Video's video quality monitoring tool was first built from serverless parts (AWS Step Functions, Lambda and S3) and hit a hard scaling limit at around 5% of the expected load. (https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90, Marcin Kolny, March 22, 2023; that address now redirects, text read from an Internet Archive copy on 2026-12-10)
- The team packed all the components into a single process running on Amazon ECS, which removed the per-step orchestration charges and the S3 round trips for video frames. (same article, March 22, 2023)
- The article's title states the result: higher scale and infrastructure costs reduced by 90%. (same article, March 22, 2023)
- Lesson: this was one service, not all of Prime Video; splitting work into many small services has a real price in money and limits, and the right shape depends on the workload.

### Figma: staying on Postgres through 100x growth

- Figma's database stack grew almost 100 times between 2020 and 2024. (https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/, Sammy Steele, March 14, 2024)
- In 2020 Figma ran on a single Postgres database on AWS's largest instance; by the end of 2022 it had caching, read replicas and about a dozen vertically split databases; it shipped its first horizontally sharded table in September 2023. (https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/, March 14, 2024)
- That first sharded table took about nine months of work and caused about ten seconds of partial unavailability at cutover. (https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/, March 14, 2024)
- Lesson: one big database, then replicas, then splitting by table group, then sharding is a normal order; each step buys years.

### Notion: sharding Postgres

- Notion split its single Postgres database into 480 logical shards on 32 physical databases in early 2021, with five minutes of planned downtime. (https://www.notion.com/blog/sharding-postgres-at-notion, Garrett Fidalgo, October 6, 2021)
- The trigger was that Postgres VACUUM kept stalling and the team feared transaction ID wraparound, which would have stopped all writes. (https://www.notion.com/blog/sharding-postgres-at-notion, October 6, 2021)
- Notion's own lesson is that it should have sharded sooner, because waiting until the database was overloaded ruled out the easier migration methods. (https://www.notion.com/blog/sharding-postgres-at-notion, October 6, 2021)
- Lesson: watch database health numbers and plan the next step before the current one is on fire.

### Discord: storing trillions of messages

- Discord's message store grew from 12 Cassandra nodes in 2017 to 177 nodes holding trillions of messages by early 2022. (https://discord.com/blog/how-discord-stores-trillions-of-messages, Bo Ingram, March 6, 2023)
- After moving to ScyllaDB it ran on 72 nodes, each holding about 9 TB against 4 TB before. (https://discord.com/blog/how-discord-stores-trillions-of-messages, March 6, 2023)
- The slowest 1% of historical message reads went from 40 to 125 ms down to about 15 ms, and the slowest 1% of inserts from 5 to 70 ms down to a steady 5 ms. (https://discord.com/blog/how-discord-stores-trillions-of-messages, March 6, 2023)
- A migration tool rewritten in Rust cut the estimated copy time from three months to nine days. (https://discord.com/blog/how-discord-stores-trillions-of-messages, March 6, 2023)
- Lesson: specialised databases earn their place only at extreme scale, and swapping one is a multi-year project.

### 37signals (Basecamp, HEY): leaving the cloud

- 37signals spent about $3.2 million on cloud in 2022 and moved seven applications onto its own servers in about six months with no increase in operations staff. (https://world.hey.com/dhh/we-have-left-the-cloud-251760fb, David Heinemeier Hansson, June 23, 2023)
- By October 2024 the cloud bill was down to $1.3 million a year, a saving of almost $2 million a year, after buying about $700,000 of Dell servers. (https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd, October 17, 2024)
- The company raised its five year savings estimate from $7 million to more than $10 million, including a planned move of almost 10 petabytes off Amazon S3. (https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd, October 17, 2024)
- Lesson: cloud rental is priced for flexibility; a company with steady, predictable load and in-house operations skill can save by owning hardware, but that is a late-stage choice.

## 6. Delivery practice

### The DORA metrics

- DORA now measures software delivery with five metrics in two groups: throughput (change lead time, deployment frequency, failed deployment recovery time) and instability (change fail rate, deployment rework rate). (https://dora.dev/guides/dora-metrics-four-keys/, read 2026-12-10)
- Change lead time is the time from committing a change to having it running in production, and change fail rate is the share of deployments that need immediate intervention such as a rollback or hotfix. (https://dora.dev/guides/dora-metrics-four-keys/, read 2026-12-10)

### Elite versus low performers (2024 report, the last one with this table)

| Level | Change lead time | Deployment frequency | Change fail rate | Recovery time | Share of respondents |
|---|---|---|---|---|---|
| Elite | Less than one day | On demand, many per day | 5% | Less than one hour | 19% |
| High | One day to one week | Daily to weekly | 20% | Less than one day | 22% |
| Medium | One week to one month | Weekly to monthly | 10% | Less than one day | 35% |
| Low | One to six months | Monthly to every six months | 40% | One week to one month | 25% |

- The table above is the 2024 DORA performance levels table. (https://services.google.com/fh/files/misc/2024_final_dora_report.pdf, page 13, 2024)
- Compared with low performers, elite performers had 127 times faster lead time, 182 times more deployments a year, 8 times lower change failure rate and 2,293 times faster recovery from failed deployments. (https://services.google.com/fh/files/misc/2024_final_dora_report.pdf, page 15, 2024)
- The 2024 report found industry does not meaningfully predict performance level. (https://services.google.com/fh/files/misc/2024_final_dora_report.pdf, page 15, 2024)
- In 2024, each 25% increase in AI adoption went with an estimated 1.5% drop in delivery throughput and a 7.2% drop in delivery stability. (https://services.google.com/fh/files/misc/2024_final_dora_report.pdf, page 40, 2024)

### The latest report (2025): AI as an amplifier

- The newest DORA report is the 2025 "State of AI-assisted Software Development"; no 2026 report was listed on DORA's research page on December 10, 2026. (https://dora.dev/research/, read 2026-12-10)
- The 2025 report drew on nearly 5,000 survey responses collected June 13 to July 21, 2025 and more than 100 hours of interviews. (https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf, pages 3 and 4, September 23, 2025)
- In 2025, 90% of respondents used AI at work, more than 80% believed it raised their productivity, and 30% reported little or no trust in AI-generated code. (https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf, page 4, September 23, 2025)
- The 2025 finding reversed 2024 on speed: AI adoption now goes with higher delivery throughput, but it still goes with more delivery instability. (https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf, page 4, September 23, 2025)
- The 2025 report replaced the elite to low table with seven team profiles, from "Foundational challenges" to "Harmonious high-achiever", and the two best profiles together were nearly 40% of the sample. (https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf, pages 15 to 19, September 23, 2025)
- The report's central claim is that AI magnifies the strengths of high-performing organisations and the dysfunctions of struggling ones. (https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf, page 3, September 23, 2025)
- 90% of organisations in the 2025 survey had adopted at least one internal platform. (https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report, September 23, 2025)

### The practices

- Trunk-based development means each developer works in small batches and merges into the main line (trunk) at least once a day. (https://dora.dev/capabilities/trunk-based-development/, read 2026-12-10)
- DORA's 2016 and 2017 data found higher performing teams keep three or fewer active branches, merge to trunk at least daily, and have no code freezes or integration phases. (https://dora.dev/capabilities/trunk-based-development/, read 2026-12-10)
- Continuous integration is the practice where each team member merges changes into the shared codebase often and every merge is verified by an automated build and tests. (https://martinfowler.com/articles/continuousIntegration.html, Martin Fowler, revised January 18, 2024)
- Continuous delivery means the product is always in a state where the latest build could be released, and continuous deployment means every good build is released to production automatically. (https://martinfowler.com/articles/continuousIntegration.html, revised January 18, 2024)
- Feature flags (feature toggles) let a team change system behaviour without changing code, and come in four kinds: release, experiment, ops and permissioning toggles. (https://martinfowler.com/articles/feature-toggles.html, Pete Hodgson, October 9, 2017)
- Blue-green deployment keeps two production environments as identical as possible, sends users to one, releases to the other, then switches, which also gives a rapid way to roll back. (https://martinfowler.com/bliki/BlueGreenDeployment.html, Martin Fowler, March 1, 2010)
- A canary release reduces risk by rolling a new version out to a small group of users before everyone. (https://martinfowler.com/bliki/CanaryRelease.html, Danilo Sato, June 25, 2014)
- Infrastructure as code means defining servers and networks through source code that is versioned, tested and reviewed like any other software, with no manual changes on live servers. (https://martinfowler.com/bliki/InfrastructureAsCode.html, Martin Fowler, March 1, 2016)
- GitHub ran 45 billion automated Actions jobs in the year to September 30, 2026, about 1,440 a second, which shows how standard automated build and test pipelines have become. (https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/, October 28, 2026)

### Containers and Kubernetes

- Containers share the host operating system and are lightweight, while each virtual machine runs a full operating system of its own on virtualised hardware. (https://kubernetes.io/docs/concepts/overview/, read 2026-12-10)
- Kubernetes is "a portable, extensible, open source platform for managing containerized workloads and services", open sourced by Google in 2014. (https://kubernetes.io/docs/concepts/overview/, read 2026-12-10)
- Kubernetes does not build your application, does not provide databases or caches, and does not dictate logging or monitoring, so a team must add and run those itself. (https://kubernetes.io/docs/concepts/overview/, read 2026-12-10)
- In the CNCF's 2025 survey, 82% of container users ran Kubernetes in production, up from 66% in 2023. (https://www.cncf.io/announcements/2026/01/20/kubernetes-established-as-the-de-facto-operating-system-for-ai-as-production-use-hits-82-in-2025-cncf-annual-cloud-native-survey/, January 20, 2026)
- In the same survey the top obstacle was cultural change within development teams (47%) and 34% named complexity. (https://www.cncf.io/announcements/2026/01/20/kubernetes-established-as-the-de-facto-operating-system-for-ai-as-production-use-hits-82-in-2025-cncf-annual-cloud-native-survey/, January 20, 2026)

### When a small team should not use Kubernetes

- Google's own guidance says to choose Cloud Run, its serverless container service, when you want no cluster to create or manage, and that it is best suited to stateless web services. (https://docs.cloud.google.com/kubernetes-engine/docs/concepts/gke-and-cloud-run, read 2026-12-10)
- The same page reserves Kubernetes (GKE) for cases that need full control of the cluster, complex stateful applications or custom infrastructure and network setups. (https://docs.cloud.google.com/kubernetes-engine/docs/concepts/gke-and-cloud-run, read 2026-12-10)
- Ably, which runs many thousands of machines across ten AWS regions, wrote that it does not use Kubernetes because it would "merely move some of our problems around instead of actually solving them". (https://ably.com/blog/no-we-dont-use-kubernetes, Maik Zumstrull, July 20, 2021)
- Ably's post says running Kubernetes needs "a full engineering team just to keep the Kubernetes clusters running". (https://ably.com/blog/no-we-dont-use-kubernetes, July 20, 2021)
- 37signals replaced a Kubernetes-backed pipeline that often took minutes to deploy HEY with its own simpler tool, Kamal, which deploys in as little as 20 seconds. (https://world.hey.com/dhh/introducing-mrsk-9330a267, David Heinemeier Hansson, February 28, 2023)
- Lesson: a team of a few engineers with one web application and one database is the case these sources describe as better served by a managed platform (section 3) than by its own Kubernetes cluster.

## 7. Reliability

### Availability "nines" and allowed downtime

| Availability | Downtime per year | Per month | Per day |
|---|---|---|---|
| 90% | 36.5 days | 3 days | 2.4 hours |
| 99% | 3.65 days | 7.2 hours | 14.4 minutes |
| 99.5% | 1.83 days | 3.6 hours | 7.20 minutes |
| 99.9% | 8.76 hours | 43.2 minutes | 1.44 minutes |
| 99.95% | 4.38 hours | 21.6 minutes | 43.2 seconds |
| 99.99% | 52.6 minutes | 4.32 minutes | 8.64 seconds |
| 99.999% | 5.26 minutes | 25.9 seconds | 0.87 seconds |

- The table above is from Google's SRE book and assumes no planned downtime. (https://sre.google/sre-book/availability-table/, read 2026-12-10)
- Each extra nine cuts allowed downtime by ten: 99.9% allows 8.76 hours a year and 99.99% allows 52.6 minutes. (https://sre.google/sre-book/availability-table/, read 2026-12-10)

### SLI, SLO, SLA and the error budget (Google SRE book)

- An SLI (service level indicator) is "a carefully defined quantitative measure of some aspect of the level of service that is provided". (https://sre.google/sre-book/service-level-objectives/, read 2026-12-10)
- An SLO (service level objective) is "a target value or range of values for a service level that is measured by an SLI". (https://sre.google/sre-book/service-level-objectives/, read 2026-12-10)
- An SLA (service level agreement) is "an explicit or implicit contract with your users that includes consequences of meeting (or missing) the SLOs they contain". (https://sre.google/sre-book/service-level-objectives/, read 2026-12-10)
- The error budget is the failure the SLO allows: a 99.999% SLO leaves a budget of 0.001% of requests for the quarter. (https://sre.google/sre-book/embracing-risk/, read 2026-12-10)
- When incidents use up the budget, releases are temporarily halted while the team invests in testing and stability. (https://sre.google/sre-book/embracing-risk/, read 2026-12-10)
- The book states that "100% is probably never the right reliability target". (https://sre.google/sre-book/embracing-risk/, read 2026-12-10)
- Google deliberately takes its internal Chubby service down in a quarter when it has been too reliable, so that other teams do not come to depend on it never failing. (https://sre.google/sre-book/service-level-objectives/, read 2026-12-10)

### RPO and RTO

- Recovery Time Objective (RTO) is the maximum acceptable delay between the interruption of service and its restoration. (https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html, read 2026-12-10)
- Recovery Point Objective (RPO) is the maximum acceptable amount of time since the last data recovery point, which is to say how much recent data you can afford to lose. (https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html, read 2026-12-10)
- Worked example from a real case: GitLab restored from a snapshot taken about 6 hours before the incident and was down about 18 hours, so its actual recovery point was about 6 hours and its actual recovery time about 18 hours. (https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/, February 10, 2017)

### Observability

- Observability means being able to understand a system from the outside by asking questions about it. (https://opentelemetry.io/docs/concepts/observability-primer/, read 2026-12-10)
- The three signals usually called the pillars are logs (timestamped messages from a service), metrics (numbers about the system aggregated over time) and traces (the recorded path of one request through the system). (https://opentelemetry.io/docs/concepts/observability-primer/, read 2026-12-10)

### Blameless postmortems

- A postmortem is a written record of an incident: its impact, the steps taken to fix it, the root causes and the follow-up actions to stop it happening again. (https://sre.google/sre-book/postmortem-culture/, read 2026-12-10)
- Blameless means the review looks at contributing causes without faulting any person or team and assumes everyone acted in good faith with the information they had. (https://sre.google/sre-book/postmortem-culture/, read 2026-12-10)
- Google's usual triggers for a postmortem include user-visible downtime beyond a set threshold, any data loss, an on-call engineer having to step in, and a failure that monitoring did not catch. (https://sre.google/sre-book/postmortem-culture/, read 2026-12-10)

### Famous outages, from the companies' own reports

CrowdStrike, July 19, 2024:

- CrowdStrike released a content configuration update for its Windows sensor at 04:09 UTC on July 19, 2024 and fixed it at 05:27 UTC, and Windows machines that took the update in those 78 minutes crashed. (https://www.crowdstrike.com/en-us/blog/falcon-update-for-windows-hosts-technical-details/, July 2024)
- The cause was a mismatch: a new template type defined 21 input fields but the sensor code supplied only 20, and with no bounds check the sensor read past the end of the list and crashed Windows. (https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf, August 6, 2024)
- The mismatch got past testing because the tests used a wildcard in the 21st field. (https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf, August 6, 2024)
- Microsoft estimated the update affected 8.5 million Windows devices, less than one percent of all Windows machines. (https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/, David Weston, July 20, 2024)
- Insurer Parametrix estimated the direct loss to US Fortune 500 companies, excluding Microsoft, at $5.4 billion. (https://fortune.com/2024/08/03/crowdstrike-outage-fortune-500-companies-5-4-billion-damages-uninsured-losses/, August 3, 2024; read in search results on 2026-12-10, a modelled estimate)
- Lesson: ship every change, including "just configuration", to a small group first (a canary release).

AWS us-east-1, October 19 to 20, 2025:

- The event ran from 11:48 PM Pacific time on October 19 to 2:20 PM on October 20, 2025, about 14.5 hours, in the N. Virginia region. (https://aws.amazon.com/message/101925/, October 2025)
- The root cause was "a latent race condition in the DynamoDB DNS management system" that left the regional DynamoDB address with no valid DNS records. (https://aws.amazon.com/message/101925/, October 2025)
- The failure spread to EC2 instance launches, Network Load Balancers, Lambda, ECS, EKS, sign-in and other services that depend on DynamoDB. (https://aws.amazon.com/message/101925/, October 2025)
- DynamoDB's DNS was restored by 2:25 AM Pacific time, yet EC2 launches did not fully recover until 1:50 PM, which shows how long the knock-on effects of a short root failure can last. (https://aws.amazon.com/message/101925/, October 2025)
- Lesson: one region is one failure domain; a multi-zone setup did not help here because the fault was region-wide.

Cloudflare, November 18, 2025 and December 5, 2025:

- On November 18, 2025 Cloudflare's network began failing at 11:20 UTC, core traffic was largely restored by about 14:30 UTC, and all services were normal at 17:06 UTC. (https://blog.cloudflare.com/18-november-2025-outage/, November 18, 2025)
- A database permissions change made a query return duplicate rows, which doubled the size of a Bot Management configuration file past a limit of 200 features and crashed the software that reads it. (https://blog.cloudflare.com/18-november-2025-outage/, November 18, 2025)
- Cloudflare stated it was not an attack and called it "Cloudflare's worst outage since 2019". (https://blog.cloudflare.com/18-november-2025-outage/, November 18, 2025)
- On December 5, 2025 a configuration change set off an old bug in Cloudflare's older proxy and returned errors for about 28% of its HTTP traffic for about 25 minutes, from 08:47 to 09:12 UTC. (https://blog.cloudflare.com/5-december-2025-outage/, December 5, 2025)
- Lesson: configuration is code; it needs the same staged rollout and size checks as software.

Facebook (Meta), October 4, 2021:

- A routine maintenance command meant to assess backbone capacity instead took down all connections in Facebook's global backbone, and a bug in the audit tool that should have stopped the command let it run. (https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/, Santosh Janardhan, October 5, 2021)
- Facebook's DNS servers then withdrew their BGP route announcements, so the servers were running but the rest of the internet could not find them. (https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/, October 5, 2021)
- Recovery was slow because the internal tools and remote access engineers would normally use also ran over the broken backbone, so staff had to go to the data centers in person. (https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/, October 5, 2021)
- Lesson: your recovery tools must not depend on the system they are meant to recover.

GitLab, January 31, 2017:

- An engineer trying to fix a broken replica ran a delete command on the primary database by mistake and removed about 300 GB of data before stopping it. (https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/, February 10, 2017)
- GitLab.com was down for about 18 hours and lost about six hours of database changes, affecting at least 5,000 projects, 5,000 comments and roughly 700 new user accounts. (https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/, February 10, 2017)
- The regular backups had been failing silently because the backup tool was the wrong version for the database and the failure emails were being rejected. (https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/, February 10, 2017)
- Disk snapshots were turned on for file servers but not for the database servers, and recovery relied on a snapshot an engineer had happened to take by hand about six hours earlier. (https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/, February 10, 2017)
- Lesson: a backup you have never restored is not a backup; test restores on a schedule.

## 8. Engineering practice in 2026

### Test pyramid, code review, technical debt

- The test pyramid says to have many fast, low-level unit tests, fewer tests at the service (API) layer, and the fewest tests that drive the whole application through its screens. (https://martinfowler.com/bliki/TestPyramid.html, Martin Fowler, May 1, 2012)
- The idea was made popular by Mike Cohn's 2009 book "Succeeding with Agile", and the reverse shape, mostly slow screen-driven tests, is called the ice-cream cone. (https://martinfowler.com/bliki/TestPyramid.html, May 1, 2012)
- Google's code review standard says the purpose of review is to make sure the overall health of the codebase improves over time. (https://google.github.io/eng-practices/review/reviewer/standard.html, read 2026-12-10)
- Google's central rule is that reviewers should approve a change once it definitely improves overall code health, even if it is not perfect. (https://google.github.io/eng-practices/review/reviewer/standard.html, read 2026-12-10)
- SmartBear's guidance, based on its study of a Cisco Systems team, is to review no more than 200 to 400 lines of code at a time, at under 500 lines an hour, for no more than 60 minutes. (https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/, read 2026-12-10)
- The same guidance says a review of 200 to 400 lines over 60 to 90 minutes should find 70% to 90% of defects. (https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/, read 2026-12-10)
- Technical debt is a metaphor coined by Ward Cunningham in 1992: flaws in internal quality make later changes harder, and the extra effort is the interest paid on the debt. (https://martinfowler.com/bliki/TechnicalDebt.html, Martin Fowler, May 21, 2019)
- Fowler's example: a feature that would take four days in clean code takes six days in messy code, so the interest is two days. (https://martinfowler.com/bliki/TechnicalDebt.html, May 21, 2019)
- Stripe's 2018 survey with Harris Poll, of more than 1,000 developers and more than 1,000 executives in five countries, found developers work 41.1 hours a week on average and spend 13.5 of them on technical debt and 3.8 on bad code, 17.3 hours in all. (https://stripe.com/files/reports/the-developer-coefficient.pdf, pages 4 to 6, September 2018)
- Stripe put the yearly cost of time spent on bad code at nearly $85 billion worldwide. (https://stripe.com/files/reports/the-developer-coefficient.pdf, page 4, September 2018)

### AI coding assistants: the latest survey data

- The 2026 Stack Overflow Developer Survey had 30,903 responses from 169 countries. (https://survey.stackoverflow.co/2026/, results published October 6, 2026)
- 73% of respondents who use AI coding assistants or agents use them daily, and of daily users 31% spend four or more hours a day with them. (https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/, October 6, 2026)
- 62% of all respondents view AI tools at least somewhat positively (31.6% very favourable, 30.4% somewhat favourable). (https://survey.stackoverflow.co/2026/, results published October 6, 2026)
- 48.0% say they trust AI output only when they can easily check it, and 12.3% do not trust it for most work tasks. (https://survey.stackoverflow.co/2026/, results published October 6, 2026)
- Among AI users, coding assistants and agents are used by 66% and chatbots by 63%. (https://survey.stackoverflow.co/2026/ai, results published October 6, 2026)
- Among users of coding agents, Claude Code is used by 66% and GitHub Copilot by 59%. (https://survey.stackoverflow.co/2026/ai, results published October 6, 2026)
- The most common AI tasks are generating code in a familiar area (69%), debugging or refactoring (64%), answering straightforward technical questions (59%), writing tests (58%) and generating code in an unfamiliar area (56%). (https://survey.stackoverflow.co/2026/ai, results published October 6, 2026)
- By model provider, 74.6% of respondents used Anthropic models, 74.3% OpenAI, 54.5% Google, 26.4% Microsoft and 18.9% DeepSeek. (https://survey.stackoverflow.co/2026/technology, results published October 6, 2026)
- When stuck, 83% search online and 70% ask an AI agent. (https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/, October 6, 2026)
- On GitHub, more than 40% of pull requests started with an AI agent's first draft by September 2026, up from 17% in March 2026. (https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/, October 28, 2026)
- Agents started 110 million pull requests in September 2026 alone. (https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/, October 28, 2026)
- GitHub recorded 34.3 billion commits in the year to September 30, 2026, more than three times the level of two years earlier, and 1.3 billion merged pull requests. (https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/, October 28, 2026)
- AI was involved in about 40% to 44% of merged pull requests in TypeScript, Python and Rust, and about 21% to 34% in Java, C# and C++. (https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/, October 28, 2026)
- 55% of GitHub Copilot's monthly active users used its agent features in September 2026, up from 35% a year earlier. (https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/, October 28, 2026)
- Google's chief executive said in October 2024 that more than a quarter of all new code at Google was generated by AI, then reviewed and accepted by engineers. (https://blog.google/inside-google/message-ceo/alphabet-earnings-q3-2024/, October 29, 2024)
- What it changed, per DORA: output goes up (higher throughput) but so does instability, and the gain depends on existing strengths such as small batches, code review, version control and a good internal platform. (https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf, pages 3 to 5, September 23, 2025)

### Most used languages and frameworks

- The most used languages in the 2026 Stack Overflow survey were JavaScript 62.0%, SQL 58.4%, HTML/CSS 58.2%, Python 58.0%, Bash/Shell 51.3%, TypeScript 43.8%, Java 27.6%, C# 27.1%, PowerShell 24.6% and C++ 24.3%. (https://survey.stackoverflow.co/2026/technology, results published October 6, 2026)
- By contributors on GitHub in 2026 the order was TypeScript first, Python second and JavaScript third. (https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/, October 28, 2026)
- GitHub reported more than 225 million developers on its platform, with 38.3 million in the US and 32.0 million in India. (https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/, October 28, 2026)
- The 2026 Stack Overflow results have no web framework chart, so the latest figures are from 2025: Node.js 48.7%, React 44.7%, jQuery 23.4%, Next.js 20.8%, Express 19.9%, ASP.NET Core 19.7%, Angular 18.2% and Vue.js 17.6%. (https://survey.stackoverflow.co/2025/technology, 2025 edition, read 2026-12-10)

### Open-source licence families and why they matter

- The MIT licence is a short permissive licence that only requires keeping the copyright and licence notices. (https://choosealicense.com/licenses/, read 2026-12-10)
- Apache 2.0 is also permissive, requires notices and a statement of changes, and adds an express grant of patent rights from contributors. (https://choosealicense.com/licenses/, read 2026-12-10)
- GPLv3 is a strong copyleft licence: if you distribute the software or your modified version, you must make the full source available under the same licence. (https://choosealicense.com/licenses/, read 2026-12-10)
- AGPLv3 goes further: the duty to share source also applies when a modified version is run as a network service, which is exactly how SaaS companies deliver software. (https://choosealicense.com/licenses/, read 2026-12-10)
- Source-available licences let you read and often use the code but restrict some uses, typically offering it as a competing service. (https://www.hashicorp.com/blog/hashicorp-adopts-business-source-license, August 10, 2023)
- HashiCorp moved future releases of its products, including Terraform, from the Mozilla Public License 2.0 to the Business Source License 1.1 on August 10, 2023, barring use in offerings that compete with HashiCorp. (https://www.hashicorp.com/blog/hashicorp-adopts-business-source-license, August 10, 2023)
- Redis moved to source-available licences in March 2024, which led AWS and Google to maintain their own fork, then added the open-source AGPLv3 as an option starting with Redis 8 on May 1, 2025. (https://redis.io/blog/agplv3/, May 1, 2025)
- Elastic, which had moved Elasticsearch to source-available licences (SSPL and Elastic License v2) about three years earlier, added AGPL as an option on August 29, 2024. (https://www.elastic.co/blog/elasticsearch-is-open-source-again, Shay Banon, August 29, 2024)
- Why it matters to a company: a dependency's licence can change under you, a copyleft licence can oblige you to publish your own changes, and buyers' lawyers check licences in due diligence, so keep a list of what you use. (reading of the four sources above)

## 9. SaaS building blocks

### Multi-tenancy models

- Single-tenancy means each database stores one customer's data; multi-tenancy means each database stores many customers' data with mechanisms to keep them apart. (https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns, updated August 27, 2026)
- AWS names the same choices silo (each tenant gets dedicated resources), pool (tenants share resources) and bridge (a mix, with some parts dedicated and some shared). (https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html, read 2026-12-10)
- Shared database with a tenant ID on every table has the lowest cost per tenant and can scale to millions of tenants, but tenant isolation is the weakest and one busy tenant can slow the others (the noisy neighbour problem). (https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns, updated August 27, 2026)
- In a shared database, restoring one tenant's data to an earlier point in time is hard, and row-level security can enforce that a query only returns one tenant's rows. (https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns, updated August 27, 2026)
- Database per tenant gives strong isolation, easy per-tenant restore and per-tenant schema changes, at higher cost and more operations work as the number of databases grows. (https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns, updated August 27, 2026)
- Microsoft's comparison rates a fully standalone app per tenant as workable for about 1 to 100s of tenants, database per tenant for 1 to 100,000s, and sharded shared databases for 1 to 1,000,000s. (https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns, updated August 27, 2026)
- Schema per tenant (one database, a separate set of tables for each customer) sits in between: customers are separated and cross-customer reporting stays easy, but every schema change must be run across every tenant's schema. (https://www.crunchydata.com/blog/designing-your-postgres-database-for-multi-tenancy, Craig Kerstiens, November 14, 2023)
- A Postgres vendor's rule of thumb is one database per customer for tens of tenants, schema per customer for hundreds, and a shared table with a tenant ID for larger counts up to millions, with database per customer best avoided beyond about 50 customers. (https://www.crunchydata.com/blog/designing-your-postgres-database-for-multi-tenancy, November 14, 2023)
- Switching tenancy model later is sometimes costly, so the choice deserves thought early. (https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns, updated August 27, 2026)

### Buy, not build: common services and one common vendor for each

These are widely used examples with list prices, not a ranking; see "Not confirmed".

- Payments: Stripe charges 2.9% plus $0.30 per successful domestic card transaction, 0.8% for ACH Direct Debit capped at $5.00, and 0.7% of volume for subscription billing. (https://stripe.com/pricing, read 2026-12-10)
- Login and user accounts: Auth0's B2B plans are free up to 25,000 monthly active users, then Essentials from $150 a month and Professional from $800 a month, each starting at 500 users. (https://auth0.com/pricing, read 2026-12-10)
- Login and user accounts: Clerk is free up to 50,000 monthly retained users per app, and Pro is $25 a month plus $0.02 per extra user. (https://clerk.com/pricing, read 2026-12-10)
- Enterprise single sign-on: WorkOS charges $125 per SSO connection for the first 15 connections and the same for directory sync, with basic user management free up to 1 million monthly active users. (https://workos.com/pricing, read 2026-12-10)
- Transactional email: Postmark's Basic plan is $15 a month for 10,000 emails, then $1.80 per extra 1,000, with a free tier of 100 emails a month. (https://postmarkapp.com/pricing, read 2026-12-10)
- Transactional email: Resend is free for 3,000 emails a month (100 a day) and $20 a month for 50,000. (https://resend.com/pricing, read 2026-12-10)
- Error tracking: Sentry is free for 5,000 errors a month, Team is $29 a month and Business $89 a month, each with 50,000 errors included. (https://sentry.io/pricing/, read 2026-12-10)
- Product analytics: PostHog gives 1 million events a month free, then charges from $0.00005 per event, and gives 5,000 session recordings and 1 million feature flag requests free. (https://posthog.com/pricing, read 2026-12-10)
- Search: Algolia is free for 10,000 search requests a month and 50,000 records, then its Grow plan charges $0.50 per extra 1,000 search requests. (https://www.algolia.com/pricing, read 2026-12-10)
- File storage: Amazon S3 Standard at $0.023 per GB a month, or Cloudflare R2 at $0.0185 with free egress (see section 3). (https://aws.amazon.com/s3/pricing/ and https://developers.cloudflare.com/r2/pricing/, read 2026-12-10)

### Infrastructure cost as a share of revenue

- SaaS Capital's 2026 survey of more than 1,000 private B2B SaaS companies found median hosting spend of 5% of annual recurring revenue, unchanged from the year before. (https://www.saas-capital.com/blog-posts/spending-benchmarks-for-private-b2b-saas-companies/, June 10, 2026)
- The same survey's other medians, as a share of annual recurring revenue: DevOps 4%, customer support and success 9%, research and development 22%, sales 15%, marketing 8% and general and administrative 15%. (https://www.saas-capital.com/blog-posts/spending-benchmarks-for-private-b2b-saas-companies/, June 10, 2026)
- Worked example: at the 5% median, a company with $1 million of recurring revenue spends about $50,000 a year, or about $4,200 a month, on hosting. (arithmetic on the SaaS Capital median above)
- At large public software companies, committed cloud spend averaged 50% of cost of revenue, and Dropbox saved nearly $75 million over two years by moving most workloads off public cloud. (https://a16z.com/the-cost-of-cloud-a-trillion-dollar-paradox/, Sarah Wang and Martin Casado, May 27, 2021)

## 10. Learning resources for a non-engineer founder

- "Designing Data-Intensive Applications", 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly, March 2026, 670 pages; price not checked): the standard book on how databases and distributed systems store, copy and move data, and the trade-offs. (https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html, March 24, 2026)
- "Site Reliability Engineering", edited by Betsy Beyer, Chris Jones, Jennifer Petoff and Niall Richard Murphy (free to read online): how Google runs production, and the source of SLOs, error budgets and blameless postmortems. (https://sre.google/sre-book/table-of-contents/ and https://sre.google/books/, read 2026-12-10)
- "The Site Reliability Workbook", by Betsy Beyer and others (free to read online): practical, worked examples of the SRE book's ideas. (https://sre.google/books/, read 2026-12-10)
- "The Phoenix Project", by Gene Kim, Kevin Behr and George Spafford (IT Revolution, first published January 2013; price not shown on the publisher's page): a novel about an IT manager rescuing a failing project, and the gentlest introduction to DevOps thinking. (https://itrevolution.com/product/the-phoenix-project/, read 2026-12-10)
- "Accelerate", by Nicole Forsgren, Jez Humble and Gene Kim (IT Revolution, March 27, 2018, 288 pages; price not shown): the research behind the DORA metrics and which practices predict delivery performance. (https://itrevolution.com/product/accelerate/, read 2026-12-10)
- "A Philosophy of Software Design", 2nd edition, by John Ousterhout (July 2021; price not shown): a short book on what makes software simple or complex, useful for judging design conversations. (https://web.stanford.edu/~ouster/cgi-bin/aposd.php, read 2026-12-10)
- "Software Engineering at Google", curated by Titus Winters, Tom Manshreck and Hyrum Wright (2020; free to read online): how a large company handles code review, testing and long-lived code. (https://abseil.io/resources/swe-book, read 2026-12-10)
- CS50's Computer Science for Business, Harvard, David J. Malan (free; nine weeks): built for managers and founders, covering algorithms, programming, AI, the internet, the web, databases and security without requiring you to become a programmer. (https://cs50.harvard.edu/business/, read 2026-12-10)
- CS50x, Harvard's Introduction to Computer Science, David J. Malan (free; eleven weeks; optional paid certificate): the full hands-on course, from C and Python to SQL and web programming. (https://cs50.harvard.edu/x/, read 2026-12-10)
- The System Design Primer, by Donne Martin (free, about 380,000 GitHub stars): a guide to how large systems are put together, with diagrams of caches, load balancers, replicas and queues. (https://github.com/donnemartin/system-design-primer, read 2026-12-10)
- MDN "How the web works" (free): a short page on clients, servers, DNS, TCP/IP and HTTP, the best first read on what happens when a page loads. (https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works, read 2026-12-10)
- DORA capability catalog (free): 34 delivery practices, each explained with how to adopt it and how to measure it. (https://dora.dev/capabilities/, read 2026-12-10)
- martinfowler.com (free): short, plain definitions of terms engineers use, including the entries cited in sections 6 and 8. (https://martinfowler.com/bliki/TechnicalDebt.html, read 2026-12-10)
- The Pragmatic Engineer, by Gergely Orosz ($15 a month or $150 a year, some posts free): a newsletter on how Big Tech and startups build and run software. (https://newsletter.pragmaticengineer.com/about, read 2026-12-10)
- The Amazon Builders' Library (website; cost not stated on the page): in-depth articles by senior Amazon engineers on designing, releasing and running large systems. (https://builder.aws.com/learn/topics/builders-library, read 2026-12-10)
- "Use The Index, Luke", by Markus Winand (free web book): how database indexes work and why queries are slow, explained for developers and readable by a patient non-engineer. (https://use-the-index-luke.com/sql/anatomy/the-tree, read 2026-12-10)
- AWS Cloud Practitioner Essentials (12 hours 45 minutes; price not shown on the page): AWS's own beginner course on cloud concepts, services, security and pricing. (https://aws.amazon.com/training/learn-about/cloud-practitioner/, read 2026-12-10)

## Not confirmed

- Search budget ran out partway through, so some items below could have been closed with one more lookup.
- Cloud market share: the Q3 2026 figures come from TechInsights, which says Synergy Research Group is now part of it; I did not find the same note on srgresearch.com. Shares for Oracle, Alibaba and the neoclouds were not given. Canalys and other trackers were not checked and usually differ by a point or two.
- Google's "53% of mobile visits are abandoned after 3 seconds" and the bounce probability figures (2017): the Think with Google page now redirects to a page without the article, so these are not included.
- Akamai's 7% figure and Parametrix's $5.4 billion CrowdStrike estimate were read in search result summaries from several outlets, not on the original reports. Parametrix sells cyber insurance and its figure is a model.
- HTTP version share: Cloudflare counts requests (HTTP/3 at 21% in 2025) while W3Techs counts websites (41.6% in December 2026); they are not comparable. Cloudflare's 2026 Year in Review was not out on December 10, 2026. A third party blog claimed HTTP/3 fell to about 20% of requests in Q3 2026; not verified.
- Typical DNS lookup time from a public resolver ranking (dnsperf.com) would not load; the DNS figures given are lab medians from the Web Almanac, which include mobile network delay.
- cloudping.co did not show which percentile or time window its grid used.
- Google Cloud and Azure prices and SLAs: Google's Compute Engine SLA and Cloud Storage pricing pages loaded without their tables, and Azure was not checked, so section 3 is AWS plus small-team platforms only.
- AWS Lambda's Arm price, EBS disk prices and RDS storage prices were not captured.
- The EC2 SLA text returned to me gave the 99.99% Region-level and 99.5% instance-level figures but not the exact wording of the multi-zone condition; check the SLA page before quoting the condition.
- The number and model of GPUs in g5.xlarge, g4dn.xlarge and p5.48xlarge were not checked; only g6.xlarge (one NVIDIA L4) was.
- Fly.io GPU prices were not on its pricing page.
- Stack Overflow 2026: the page says more than 87% have "some level of trust" in AI output against 31% last year; the question wording clearly changed, so do not chart these as a trend. The share of all developers who use AI tools at all was not stated in a form I could confirm. The "66%" and "59%" for Claude Code and GitHub Copilot have a base of coding agent users, not all developers.
- GitHub Octoverse 2026 gives no figure for the share of all code written by AI; the closest measures are pull requests started by agents and AI involvement in merged pull requests.
- Google's "more than a quarter of new code" is from October 2024; I found no confirmed 2026 update.
- DORA: no 2026 report was listed. The 2025 report does not publish an elite to low table, so the table in section 6 is from 2024. The 2024 sample size was not confirmed.
- Instagram: the original 2011 engineering post timed out; the "3 engineers, 14 million users" figures are from High Scalability's summary of it.
- Prime Video: the original article address now redirects to a general Amazon page; the text was read from an Internet Archive copy fetched directly. The "90%" is in the article's title; the body text I read did not restate the figure.
- Facebook's October 2021 outage: the engineering post gives no duration (commonly reported as about six hours) and no cost.
- AWS October 2025 and Cloudflare November 2025: neither company's report gives a cost. No verified primary postmortem for a major 2026 outage was found.
- 37signals: its marketing page says "$1m/year" savings while the October 2024 post says almost $2 million a year; the post is the later and more specific source. Whether the S3 exit finished in 2025 as planned was not checked.
- Kubernetes for small teams: no source gives a numeric threshold; the Ably and 37signals posts are company opinions and Google's page is product guidance.
- "Three pillars of observability": the phrase is usually credited to Cindy Sridharan's "Distributed Systems Observability" (O'Reilly, 2018), but the O'Reilly page refused to load, so the definitions cited are OpenTelemetry's.
- SmartBear's page does not state the Cisco study's size; the often quoted "2,500 reviews of 3.2 million lines" was not confirmed.
- Stripe's Developer Coefficient is from 2018 and is self-reported; no newer study of time lost to technical debt was checked.
- "Usual vendor" for each buy-not-build service: no market share source was found, so the vendors listed are common examples with verified prices, not leaders by share. Stripe's surcharge for international cards was not on the page read.
- Infrastructure cost: SaaS Capital's 5% is hosting only for private B2B SaaS; other sources seen in search (not opened) quote 6% to 12% or more for all cloud spend, and AI-heavy products run higher. Hosting share by company size was in a chart that did not load.
- Book and course prices: publishers' pages for The Phoenix Project, Accelerate, A Philosophy of Software Design and DDIA show no price; CS50 certificate prices and the AWS Cloud Practitioner course and exam prices were not shown. The Phoenix Project page lists both a "4th Edition" dated September 3, 2024 and a "5th Anniversary Edition", so the current edition label is unclear.
- Open-source licence popularity (which licence is most used) was not checked.
