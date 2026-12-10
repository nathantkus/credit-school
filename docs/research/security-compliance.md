# Security, company IT and compliance, checked December 10, 2026

Research notes for a self-study course. Audience: two non-engineer founders of a small US B2B software company that sells to banks and handles their customers' financial documents.

How to read this file: every bullet is one fact, followed by the page it was read on and the date of the source or the date it was read. "Read 2026-12-10" means the page was loaded that day. A source marked "secondary" is a news or vendor page, not the publisher of the fact. This is teaching material, not legal advice: it says what a rule requires and does not say what any company should do. Items that could not be pinned down are listed at the end under "Not confirmed".

## 1. The threat picture now

### Verizon Data Breach Investigations Report, 2026 edition (the 19th)

- The 2026 report studied more than 31,000 security incidents, of which more than 22,000 were confirmed data breaches, in 145 countries. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, published May 19, 2026)
- Verizon's report page says the incidents cover November 1, 2024 to October 31, 2025. (https://www.verizon.com/business/resources/reports/dbir.html, read 2026-12-10)
- Exploiting a software flaw is now the most common way in: it was the first step in 31% of breaches, while stolen or misused logins ("credential abuse", the previous leader) fell to 13%. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- Verizon says this is the first time in the report's 19 years that software flaws have passed stolen logins as the top entry point. (https://www.verizon.com/about/news/breach-industry-wide-dbir-finds, May 19, 2026)
- Organisations fully fixed only 26% of the most critical known flaws (those on CISA's Known Exploited Vulnerabilities list) in 2025, down from 38% the year before. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- The median time to fully fix such a flaw rose to 43 days from 32 days the year before. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- Ransomware was present in 48% of all breaches, up from 44% the year before. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- 69% of ransomware victims did not pay, and the median ransom paid fell to $139,875 from $150,000. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- A third party (a supplier, vendor or software provider) was involved in 48% of breaches, a 60% increase on the year before. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- A human element (a person tricked, making a mistake or misusing access) was present in 62% of breaches, up slightly from 60%. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- Phishing was the first step in 16% of breaches, the same as the year before, and pretexting (a made-up story, often by phone) reached 6%. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- In phishing tests, people clicked 40% more often on voice and text message lures than on email lures. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- 45% of employees were regular users of AI tools on work devices, up from 15% a year earlier, and 67% of those users signed in with a non-work account. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- In finance and insurance, the first step was a software flaw in 22% of breaches, phishing in 20% and credential abuse in 15%, with a human element in 65% and a third party in 34%. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- In small and medium businesses, Verizon counted 7,256 incidents with 7,152 confirmed breaches, with a third party involved in 55% and a human element in 45%. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- Verizon defines an incident as an event that compromises the confidentiality, integrity or availability of an information asset, and a breach as an incident with confirmed disclosure of data to an unauthorised party. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)

### IBM Cost of a Data Breach Report 2026

- The global average cost of a data breach reached a record $4.99 million, 12% higher than the year before. (https://www.ibm.com/reports/data-breach, read 2026-12-10)
- The study covered 602 organisations that had breaches between March 2025 and February 2026. (https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average, July 29, 2026)
- One in four malicious breaches was AI-enabled, a 56% increase, and those breaches cost $6 million on average. (https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average, July 29, 2026)
- Breaches in financial services averaged $6.3 million. (https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average, July 29, 2026)
- Organisations that used AI and automation widely in their security work had breach costs $1.93 million lower on average than those that used none. (https://www.ibm.com/reports/data-breach, read 2026-12-10)
- Only 37% of breached organisations encrypted sensitive data both in storage and in transit. (https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average, July 29, 2026)
- Reported ransomware incidents rose to 39% of breaches from 34% the year before. (https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average, July 29, 2026)
- Detection, escalation and lost business together made up 63% of breach costs. (https://www.ibm.com/think/x-force/2026-cost-of-a-data-breach-ai-adversaries-enterprise-risk, read 2026-12-10)
- Secondary: Network World reports from the same study that malicious attacks caused 55% of breaches, human error 23% and IT failure 22%. (https://www.networkworld.com/article/4202554/ibm-ai-driven-attacks-increased-56-last-year-and-data-breach-costs-are-up-12.html, read 2026-12-10)
- Secondary: Network World reports that voice and text message phishing made up 17% of attacks and cost $5.29 million on average, the highest of any way in. (https://www.networkworld.com/article/4202554/ibm-ai-driven-attacks-increased-56-last-year-and-data-breach-costs-are-up-12.html, read 2026-12-10)
- Secondary: Network World reports that customer personal data was the most stolen type of data, in 52% of breaches, at $192 per record on average. (https://www.networkworld.com/article/4202554/ibm-ai-driven-attacks-increased-56-last-year-and-data-breach-costs-are-up-12.html, read 2026-12-10)

### FBI Internet Crime Complaint Center (IC3), 2025 annual report

- The FBI received 1,008,597 complaints in 2025 with reported losses of $20.877 billion, 26% more than in 2024. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)
- Business email compromise (BEC) drew 24,768 complaints and $3,046,598,558 in reported losses in 2025, second only to investment fraud at $8,648,617,756. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)
- BEC losses were $2,946,830,270 in 2023, $2,770,151,146 in 2024 and $3,046,598,558 in 2025. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)
- The FBI defines BEC as a scam aimed at businesses or people who make wire payments, in which criminals take over email accounts or other communications to cause an unauthorised transfer of funds. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)
- Businesses reported more than $30 million in losses to BEC scams that involved AI in 2025. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)
- Phishing and spoofing was the most reported crime type by count, with 191,561 complaints and $215,843,126 in losses. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)
- Ransomware drew 3,611 complaints and $32,320,105 in reported losses, a figure the FBI says leaves out lost business, time, wages and equipment. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)

### Five breaches, each with one clear lesson

MOVEit, 2023: one flaw in a supplier's product reached thousands of organisations.

- The flaw was an SQL injection weakness (CVE-2023-34362) in Progress Software's MOVEit Transfer file transfer product. (https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a, June 7, 2023)
- The CL0P ransomware group, also called TA505, began exploiting the flaw on May 27, 2023. (https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a, June 7, 2023)
- The security firm Emsisoft counted 2,773 organisations and 95,788,491 individuals affected, using state breach notices, SEC filings and the attackers' own site. (https://www.emsisoft.com/en/blog/44123/unpacking-the-moveit-breach-statistics-and-analysis/, tally as of June 28, 2024)
- Emsisoft says the count of individuals may double-count people who were customers of more than one affected organisation. (https://www.emsisoft.com/en/blog/44123/unpacking-the-moveit-breach-statistics-and-analysis/, tally as of June 28, 2024)

Snowflake customer accounts, 2024: stolen passwords worked because there was no second factor.

- An attacker logged in to customers' Snowflake data accounts with usernames and passwords that had been stolen earlier by password-stealing malware, then stole data and demanded payment. (https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion, June 10, 2024)
- Mandiant and Snowflake notified about 165 organisations that they might be exposed. (https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion, June 10, 2024)
- Mandiant found no evidence that Snowflake's own systems were breached. (https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion, June 10, 2024)
- Mandiant named three causes: the accounts had no multi-factor authentication, stolen passwords had not been changed (some were four years old), and there was no rule limiting which network locations could connect. (https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion, June 10, 2024)
- At least 79.7% of the accounts the attacker used had passwords that were already known to be exposed, the earliest from November 2020. (https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion, June 10, 2024)

LastPass, 2022: a senior engineer's home computer was the way in.

- In August 2022 an attacker first broke into a LastPass employee's work laptop and took encrypted company credentials from the development environment. (https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined, December 11, 2025)
- The attacker then got onto the personal device of a senior employee through a known flaw in a third-party streaming service and recorded the employee's master password with a keylogger. (https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined, December 11, 2025)
- The employee's personal and business password vaults shared one master password, and the business vault held the cloud access key and decryption key the attacker needed to copy the backup database. (https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined, December 11, 2025)
- The UK Information Commissioner's Office fined LastPass UK Ltd 1.2 million pounds and said up to 1.6 million UK users were affected. (https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined, December 11, 2025)
- The data taken included customer names, email addresses, phone numbers and stored website addresses, and the regulator found no evidence that customer passwords were decrypted. (https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined, December 11, 2025)

Okta support system, 2023: a work password saved in a personal account, and sensitive files handed to a help desk.

- An attacker had access to Okta's customer support system from September 28 to October 17, 2023. (https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/, November 3, 2023)
- The attacker used a service account whose username and password an employee had saved to a personal Google account while signed in to Chrome on a company laptop. (https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/, November 3, 2023)
- Files belonging to 134 customers were accessed, and session tokens inside some of those files were used to take over the live Okta sessions of 5 customers. (https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/, November 3, 2023)
- Okta responded by disabling the account and blocking personal Google profiles in Chrome on company laptops. (https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/, November 3, 2023)

Change Healthcare, 2024: one remote login page without a second factor.

- On February 12, 2024 criminals used stolen credentials to log in to a Change Healthcare Citrix remote access portal that did not have multi-factor authentication. (https://docs.house.gov/meetings/IF/IF02/20240501/117242/HHRG-118-IF02-Wstate-WittyS-20240501-U5.pdf, testimony of UnitedHealth Group's chief executive, May 1, 2024)
- Ransomware was deployed nine days later, on the morning of February 21, 2024, by a group calling itself ALPHV or BlackCat. (https://docs.house.gov/meetings/IF/IF02/20240501/117242/HHRG-118-IF02-Wstate-WittyS-20240501-U5.pdf, May 1, 2024)
- The chief executive told the Senate Finance Committee that the company paid a ransom of $22 million. (https://www.govinfo.gov/content/pkg/CHRG-118shrg63595/html/CHRG-118shrg63595.htm, hearing of May 1, 2024)
- Secondary: the final count of people affected was 192.7 million, reported in August 2025. (https://www.hipaajournal.com/change-healthcare-responding-to-cyberattack/, read 2026-12-10)
- Secondary: UnitedHealth Group put the total 2024 cost of the attack at $2.87 billion. (https://www.hipaajournal.com/change-healthcare-responding-to-cyberattack/, read 2026-12-10)

## 2. Core ideas

- Confidentiality means keeping authorised limits on who can see and share information, including protecting personal privacy and business secrets. (https://csrc.nist.gov/glossary/term/confidentiality, read 2026-12-10)
- Integrity means guarding against improper changes to or destruction of information. (https://csrc.nist.gov/glossary/term/integrity, read 2026-12-10)
- Availability means timely and reliable access to and use of information. (https://csrc.nist.gov/glossary/term/availability, read 2026-12-10)
- These three together are the security objectives US federal standards use to rate how much harm a failure would cause. (https://csrc.nist.gov/pubs/fips/199/final, February 2004)
- Authentication answers "who are you": NIST's shortest definition is the corroboration that a person is the one claimed. (https://csrc.nist.gov/glossary/term/authentication, read 2026-12-10)
- Authorisation answers "what may you do": NIST defines it as the granting or denying of access rights to a user, program or process. (https://csrc.nist.gov/glossary/term/authorization, read 2026-12-10)
- Least privilege is the principle that each user or program gets only the minimum access needed to do its assigned task. (https://csrc.nist.gov/glossary/term/least_privilege, read 2026-12-10)
- Defence in depth is a strategy that combines people, technology and operations to set up barriers across several layers, so that an attack missed by one layer is caught by another. (https://csrc.nist.gov/glossary/term/defense_in_depth, read 2026-12-10)
- Zero trust is NIST's term for a set of security approaches that move defences away from a fixed network edge and assume no user or device is trusted just because of where it sits on the network, so each request is checked before access is given. (https://csrc.nist.gov/pubs/sp/800/207/final, August 2020)
- Threat modelling is a way for a team to find and fix likely security problems early in design, when they are cheapest to fix. (https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats, updated March 4, 2026)
- STRIDE is Microsoft's checklist of six threat types: Spoofing (pretending to be someone else), Tampering (changing data), Repudiation (denying an action with no proof either way), Information disclosure (exposing data), Denial of service (making a system unavailable) and Elevation of privilege (gaining powers one should not have). (https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats, updated March 4, 2026)
- Under the cloud shared responsibility model, Amazon Web Services secures the hardware, software, networking and buildings that run its cloud ("security of the cloud"), and the customer secures what it puts there, such as its data, access permissions and application settings ("security in the cloud"). (https://aws.amazon.com/compliance/shared-responsibility-model/, read 2026-12-10)
- Under the same model some jobs are split: AWS patches its own infrastructure while the customer patches its own operating systems and applications. (https://aws.amazon.com/compliance/shared-responsibility-model/, read 2026-12-10)

## 3. Identity and login

### Password rules (NIST SP 800-63B, revision 4)

- NIST published the final SP 800-63B-4, "Digital Identity Guidelines: Authentication and Authenticator Management", on July 31, 2025, replacing the earlier SP 800-63B (last dated March 2, 2020). (https://csrc.nist.gov/pubs/sp/800/63/b/4/final, July 2025)
- A password used as the only login factor must be at least 15 characters long. (https://pages.nist.gov/800-63-4/sp800-63b.html, page dated August 26, 2025)
- A password used only as one part of a multi-factor login may be shorter but must be at least 8 characters. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- Services should accept passwords of at least 64 characters. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- Services must not impose composition rules such as "one capital letter, one number, one symbol". (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- Services must not require passwords to be changed on a schedule, but must force a change when there is evidence of compromise. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- A new password must be checked against a blocklist of common, expected or already-breached passwords. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- Services must not use security questions or password hints when a password is chosen. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- Services must allow password managers and autofill, and should allow pasting. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- Services must limit the number of failed login attempts. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)

### How passwords are stored

- Passwords should be hashed, not encrypted: a hash is a one-way function, so the original password cannot be recovered from what is stored. (https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html, read 2026-12-10)
- A salt is a unique random value added to each password before hashing, so that two users with the same password get different hashes and pre-computed lookup tables do not work. (https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html, read 2026-12-10)
- A work factor makes each hash slow on purpose, which makes every guess by an attacker more expensive. (https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html, read 2026-12-10)
- OWASP's first choice of algorithm is Argon2id with at least 19 MiB of memory, 2 iterations and 1 degree of parallelism. (https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html, read 2026-12-10)
- OWASP's second choice, where Argon2id is not available, is scrypt. (https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html, read 2026-12-10)
- OWASP lists bcrypt for older systems only, with a work factor of at least 10. (https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html, read 2026-12-10)
- Where US government FIPS-140 compliance is required, OWASP lists PBKDF2 with 600,000 iterations of HMAC-SHA256. (https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html, read 2026-12-10)

### Multi-factor authentication (MFA)

- MFA means proving identity with at least two different kinds of factor: something you know (a password), something you have (a token or phone) or something you are (a fingerprint). (https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf, October 2022)
- CISA ranks MFA from strongest to weakest: phishing-resistant MFA (FIDO/WebAuthn or smart cards), then app codes and app push with number matching, then app push without number matching, then text message or voice codes. (https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf, October 2022)
- App codes and number-matching push still fall to phishing, because a fake login page can ask the user to type the code. (https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf, October 2022)
- Plain "tap to approve" push falls to push bombing, where an attacker sends prompts until the user taps Accept. (https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf, October 2022)
- Text message and voice codes also fall to SIM swaps (the attacker gets the phone number moved to their SIM card) and to weaknesses in the phone network, and CISA calls them a last resort. (https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf, October 2022)
- CISA says the only widely available phishing-resistant method is FIDO/WebAuthn. (https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf, October 2022)
- NIST defines phishing resistance as the ability of the login method itself to stop secrets being handed to a fake site, without relying on the user to spot the fake. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- NIST says methods where the user types in a code, such as one-time codes and text messages, are not phishing resistant. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- A Microsoft study of its business accounts found that MFA cut the risk of account takeover by 99.22% overall and by 98.56% even when the password had already leaked. (https://arxiv.org/abs/2305.00945, May 1, 2023)
- The same Microsoft study found that authenticator apps did better than text message codes. (https://arxiv.org/abs/2305.00945, May 1, 2023)
- Google research with New York University and UC San Diego found that a text message code blocked 100% of automated bot attacks, 96% of bulk phishing and 76% of targeted attacks. (https://security.googleblog.com/2019/05/new-research-how-effective-is-basic.html, May 17, 2019, figures read from the search engine's quotation of the post on 2026-12-10)
- The same Google post reported that no user who signed in only with security keys fell to targeted phishing during the study. (https://security.googleblog.com/2019/05/new-research-how-effective-is-basic.html, May 17, 2019, read from the search engine's quotation of the post on 2026-12-10)

### Passkeys and FIDO2

- A passkey is a login credential built on FIDO standards that replaces the password with a pair of cryptographic keys, with the secret half kept on the user's own device. (https://fidoalliance.org/passkeys/, read 2026-12-10)
- The user approves a passkey sign-in with the same fingerprint, face or PIN that unlocks the device. (https://fidoalliance.org/passkeys/, read 2026-12-10)
- Because there is no shared secret to type and the server holds nothing secret, a passkey cannot be typed into a fake site or stolen in a password database leak. (https://fidoalliance.org/passkeys/, read 2026-12-10)
- Synced passkeys are stored in a cloud service and copied across a user's devices, while device-bound passkeys, such as those on hardware security keys, never leave one device. (https://fidoalliance.org/passkeys/, read 2026-12-10)
- NIST does not allow synced passkeys at its highest assurance level (AAL3), which requires a key that cannot be exported. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- The FIDO Alliance estimates that 5 billion passkeys are in use worldwide. (https://fidoalliance.org/fido-alliance-reports-accelerating-global-passkey-adoption-on-world-passkey-day-2026/, May 7, 2026)
- In an April 2026 survey of 11,000 consumers in ten countries, 90% knew of passkeys, 75% had turned one on for at least one account and 49% used them regularly where offered. (https://fidoalliance.org/fido-alliance-reports-accelerating-global-passkey-adoption-on-world-passkey-day-2026/, May 7, 2026)
- In a matching survey of 1,400 decision-makers at organisations with 500 or more employees, 68% had deployed or were deploying passkeys for employee sign-in. (https://fidoalliance.org/fido-alliance-reports-accelerating-global-passkey-adoption-on-world-passkey-day-2026/, May 7, 2026)
- Among services that report to the FIDO Passkey Index, 36% of successful sign-ins used a passkey in 2026, up from 26% in 2025. (https://fidoalliance.org/passkey-index-2026/, October 15, 2026)
- The same index reports that passkey sign-ins succeed 93% of the time against 78% for traditional MFA sign-ins, and save 27 seconds each on average. (https://fidoalliance.org/passkey-index-2026/, October 15, 2026)

### Single sign-on, provisioning and roles

- Single sign-on (SSO) means a user logs in once at one trusted site and can then reach a second site without logging in again, because the second site trusts the first site's statement about the user. (https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html, March 25, 2008)
- SAML is a framework for exchanging security information between business partners, in which an identity provider logs the user in and vouches for them, and a service provider accepts that statement and grants access. (https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html, March 25, 2008)
- OpenID Connect is a simple identity layer on top of OAuth 2.0, in which the login result is delivered as an ID Token, a signed token that carries claims about the user's login. (https://openid.net/specs/openid-connect-core-1_0.html, December 15, 2023)
- OAuth 2.0 in one paragraph: it is a framework that lets a third-party application get limited access to a web service, either on behalf of the person who owns the data or for itself, without that person handing over a password; it defines four roles (resource owner, client, authorisation server, resource server) and it is about authorisation, not login. (https://www.rfc-editor.org/rfc/rfc6749, October 2012)
- SCIM is a web protocol with a common user format that lets one system create, update and remove user accounts in another, meant to cut the cost and complexity of user management. (https://www.rfc-editor.org/rfc/rfc7644, September 2015)
- Role-based access control (RBAC) gives each user one or more roles and gives each role a set of permissions, which lowers the cost of managing access. (https://csrc.nist.gov/projects/role-based-access-control, read 2026-12-10)
- RBAC was formalised by David Ferraiolo and Rick Kuhn in 1992 and became a US national standard (ANSI/INCITS 359) in 2004. (https://csrc.nist.gov/projects/role-based-access-control, read 2026-12-10)

### Why enterprise buyers ask for SSO

- CISA describes SSO as part of basic security hygiene. (https://www.cisa.gov/news-events/news/why-smbs-dont-deploy-single-sign-sso, June 20, 2024)
- CISA notes that MFA can often be added to business applications by connecting them to a company's identity and SSO system. (https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf, October 2022)
- Software vendors often sell SSO only in a premium tier with a minimum number of users, a practice known as the "SSO tax". (https://www.cisa.gov/news-events/news/why-smbs-dont-deploy-single-sign-sso, June 20, 2024)
- CISA asks software makers to include SSO in the basic product at no extra charge. (https://www.cisa.gov/news-events/news/why-smbs-dont-deploy-single-sign-sso, June 20, 2024)
- The federal Safeguards Rule requires a covered financial institution to limit each authorised user's access to only the customer information that user needs for the job. (https://www.ecfr.gov/current/title-16/part-314, section 314.4(c)(1), current to December 1, 2026)

## 4. Application security

### OWASP Top 10

- The current edition is the OWASP Top 10:2025, which replaced the 2021 edition. (https://top10.owasp.org/2025, read 2026-12-10)
- The 2025 list was built from data on more than 2.8 million applications. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A01 Broken Access Control: the checks on what a user may see or do are missing or flawed. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A02 Security Misconfiguration: a system is set up insecurely. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A03 Software Supply Chain Failures: a weakness enters through third-party code, build systems or the way software is distributed. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A04 Cryptographic Failures: encryption is weak or missing, which often exposes sensitive data. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A05 Injection: input from an untrusted source is run as a command or code. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A06 Insecure Design: security was not built into the design. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A07 Authentication Failures: weaknesses in checking who a user is. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A08 Software or Data Integrity Failures: code or data is trusted without being verified. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A09 Security Logging and Alerting Failures: security events are not recorded or nobody is alerted, so attacks go unnoticed. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- A10 Mishandling of Exceptional Conditions: errors and unusual conditions are handled badly, for example a system that fails open. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- Compared with 2021, A10 is new, A03 widens the old "Vulnerable and Outdated Components" category to the whole supply chain, and server-side request forgery was folded into A01. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)

### OWASP API Security Top 10 (2023 edition)

- API1 Broken Object Level Authorization: an API hands over a record by its ID without checking that the caller owns it. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API2 Broken Authentication: flawed login lets attackers steal tokens or pose as other users. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API3 Broken Object Property Level Authorization: missing checks on individual fields expose or allow changes to data. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API4 Unrestricted Resource Consumption: no limits on usage lead to outages or rising bills. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API5 Broken Function Level Authorization: ordinary users can reach admin functions. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API6 Unrestricted Access to Sensitive Business Flows: a business process can be abused by automation even without a coding bug. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API7 Server Side Request Forgery: an API fetches a web address supplied by a user without checking it. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API8 Security Misconfiguration: complex or poorly secured settings open the door. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API9 Improper Inventory Management: old versions and forgotten test endpoints stay exposed. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- API10 Unsafe Consumption of APIs: data from a third-party API is trusted too easily. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)

### Five attack types in one sentence each

- Injection is when text typed by an attacker is treated by the system as a command, as in the SQL injection flaw behind the MOVEit breach. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10; https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a, June 7, 2023)
- Cross-site scripting (XSS) is a form of injection, grouped by OWASP under A05, in which the attacker's input is run as code. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)
- Broken access control is when the rules on what a signed-in user may see or do are missing or wrong, so one customer can reach another customer's data. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10; https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- Server-side request forgery (SSRF) is when an attacker gets a server to fetch a web address of the attacker's choosing, so the server sends requests to places it should not. (https://api-security.owasp.org/editions/2023/en/0x11-t10, read 2026-12-10)
- A supply chain attack is a compromise that arrives through a dependency, a build system or the channel that delivers software, not through the company's own code. (https://top10.owasp.org/2025/0x00_2025-Introduction/, read 2026-12-10)

### Scanning, testing and frameworks

- Dependency scanning: GitHub's Dependabot alerts tell a team when software it depends on has a known security flaw, and are available on all GitHub plans. (https://docs.github.com/en/code-security/getting-started/github-security-features, read 2026-12-10)
- Secret scanning automatically finds passwords and keys that were saved into code, and push protection blocks an upload that contains one. (https://docs.github.com/en/code-security/getting-started/github-security-features, read 2026-12-10)
- On GitHub, secret scanning and code scanning are free for public repositories and need a paid product for private ones. (https://docs.github.com/en/code-security/getting-started/github-security-features, read 2026-12-10)
- The Safeguards Rule defines penetration testing as a test in which assessors try to get around or defeat a system's security features from outside or inside. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- Where a covered financial institution has no effective continuous monitoring, the Safeguards Rule requires a penetration test every year and a vulnerability assessment at least every six months. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- The bank regulators' third-party guidance names the results of vulnerability and penetration tests as information a bank can review when it assesses a vendor. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Vendor estimate: Astra Security prices a web application penetration test at $5,000 to $50,000 and an API test at $5,000 to $30,000. (https://www.getastra.com/blog/penetration-testing/cost/, updated November 12, 2026)
- Vendor estimate: Software Secured describes three price tiers: $5,000 to $10,000 for mostly automated checks, $15,000 to $50,000 for a human-led web application test, and $75,000 to $150,000 or more for a broad enterprise test. (https://www.softwaresecured.com/post/penetration-testing-cost, read 2026-12-10)
- Vendor estimate: Secureframe puts the penetration test done alongside a SOC 2 audit at about $15,000. (https://secureframe.com/hub/soc-2/audit-cost, read 2026-12-10)
- A bug bounty program pays outside researchers who find and report security flaws, and Microsoft's programs list top awards of up to $250,000 for endpoint products and up to $100,000 for cloud products. (https://www.microsoft.com/en-us/msrc/bounty, read 2026-12-10)
- NIST's Secure Software Development Framework (SSDF, SP 800-218 version 1.1) is a core set of secure development practices that can be added to any way of building software, and it gives buyers and suppliers a shared vocabulary. (https://csrc.nist.gov/pubs/sp/800/218/final, February 2022)
- A draft of SSDF version 1.2 (SP 800-218 revision 1) was released on December 17, 2025 and NIST still called it a draft in May 2026. (https://csrc.nist.gov/pubs/sp/800/218/r1/ipd, December 17, 2025, read from search results on 2026-12-10)
- The Safeguards Rule requires covered financial institutions to adopt secure development practices for software they build in-house and to test the security of software they buy. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- OWASP's Application Security Verification Standard (ASVS) version 5.0.0, published May 30, 2025, is a free list of security requirements for designing, building and testing web applications. (https://asvs.owasp.org/, read 2026-12-10)

## 5. Data protection

### Encryption in transit and at rest

- TLS is the protocol that encrypts data moving between a browser and a server; versions 1.0 and 1.1 were formally retired in March 2021. (https://www.rfc-editor.org/rfc/rfc8996, March 2021)
- The versions in use now are TLS 1.2, recommended since 2008, and TLS 1.3, published in 2018. (https://www.rfc-editor.org/rfc/rfc8996, March 2021)
- NIST required US government servers to support TLS 1.3 by January 1, 2024. (https://csrc.nist.gov/pubs/sp/800/52/r2/final, August 2019)
- AES is the US government's standard cipher for stored data and comes in 128-bit, 192-bit and 256-bit key sizes, the last known as AES-256. (https://csrc.nist.gov/pubs/fips/197/final, published November 26, 2001, updated May 9, 2023)
- The Safeguards Rule requires covered financial institutions to encrypt all customer information both in transit over external networks and at rest, or to use other controls approved in writing by the person in charge of security. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)

### Keys, tokens and backups

- A key management service creates and controls encryption keys for the customer; in AWS's service the keys are kept in certified hardware security modules and never leave the service unencrypted. (https://docs.aws.amazon.com/kms/latest/developerguide/overview.html, read 2026-12-10)
- Encryption keys are arranged in layers, and the top key (the root key) that protects all the others is what a key management service guards. (https://docs.aws.amazon.com/kms/latest/developerguide/overview.html, read 2026-12-10)
- Tokenisation swaps a sensitive value for a stand-in: the card industry defines an index token as a random value from a table that corresponds to a given card number. (https://www.pcisecuritystandards.org/glossary/, read 2026-12-10)
- The 3-2-1 backup rule is 3 copies of important files, on 2 different types of storage, with 1 copy kept off-site. (https://www.cisa.gov/back-business-data, read 2026-12-10)
- CISA also says to protect backups with encryption and offline copies and to test that data can be restored, fully and in part. (https://www.cisa.gov/back-business-data, read 2026-12-10)

### Retention, deletion and location

- The Safeguards Rule requires covered financial institutions to securely dispose of customer information no later than two years after it was last used to serve the customer, unless it is needed for a legitimate business purpose or the law requires it to be kept. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- Under the GDPR, a contract with a processor must require it to delete or return all personal data when the service ends, at the customer's choice. (https://gdpr-info.eu/art-28-gdpr/, read 2026-12-10)
- Data residency: the bank regulators' third-party guidance tells banks to consider the geographic location of a vendor's subcontractors and of the data they hold. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Under the GDPR, a processor may move personal data to a country outside the EU only on the documented instructions of its customer. (https://gdpr-info.eu/art-28-gdpr/, read 2026-12-10)

### Logging and audit trails

- The Safeguards Rule requires covered financial institutions to monitor and log the activity of authorised users and to detect unauthorised access to, use of, or tampering with customer information. (https://www.ecfr.gov/current/title-16/part-314, section 314.4(c)(8), current to December 1, 2026)
- CIS Control 8, Audit Log Management, is to collect, review and keep event logs that help detect and investigate attacks. (https://www.cisecurity.org/controls/cis-controls-list, read 2026-12-10)

### Post-quantum cryptography

- On August 13, 2024 NIST approved its first three post-quantum standards: FIPS 203 (ML-KEM, for agreeing a secret key), FIPS 204 (ML-DSA, for digital signatures) and FIPS 205 (SLH-DSA, for digital signatures). (https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved, August 13, 2024)
- NIST published the final version of its transition plan, IR 8547, in October 2026. (https://csrc.nist.gov/pubs/ir/8547/final, October 27, 2026)
- NIST will deprecate public-key methods that a quantum computer could break (such as RSA and elliptic-curve methods) after 2030 and disallow them under its standards after 2035. (https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf, October 2026)
- The US government's most sensitive systems must adopt post-quantum methods for key agreement by December 31, 2030 and for digital signatures by December 31, 2031. (https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf, October 2026)
- Federal agencies must support TLS 1.3 no later than January 2, 2030. (https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf, October 2026)
- The urgency comes from "harvest now, decrypt later": an adversary can collect encrypted data today and decrypt it once quantum computers mature. (https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf, October 2026)
- NIST says past changes of cryptography have taken 10 to 20 years from a finished standard to full use. (https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf, October 2026)
- NIST has chosen HQC as a backup to ML-KEM and is still writing that standard and a signature standard based on FALCON. (https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf, October 2026)

## 6. Company IT for a small team

### Identity provider and device management

- An identity provider is the system that logs users in and vouches for them to other applications. (https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html, March 25, 2008)
- Microsoft Entra ID is one such product: Microsoft's device tool relies on it for login, groups and single sign-on. (https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune, updated July 1, 2026)
- Mobile device management (MDM) lets an organisation configure devices remotely, update software and settings, check that devices follow company policy, and lock or erase a device from afar. (https://support.apple.com/guide/deployment/intro-to-mdm-profiles-depc0aadd3fe/web, read 2026-12-10)
- Microsoft Intune is a cloud service that enrols, configures, secures and updates devices running Android, iOS, Linux, macOS and Windows. (https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune, updated July 1, 2026)
- Jamf Pro is a product for managing and securing Apple devices. (https://www.jamf.com/products/jamf-pro/, read 2026-12-10)
- NIST's guide to managing mobile devices covers company-owned and employee-owned phones and tablets through their whole life, from set-up to disposal. (https://csrc.nist.gov/pubs/sp/800/124/r2/final, May 2023)
- CISA's actions for a small business's IT lead include turning on disk encryption on Windows and Mac laptops and removing administrator rights from everyday laptop accounts. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)

### Endpoint protection

- CIS Control 10, Malware Defenses, is to stop malicious code from being installed, spreading or running on company devices. (https://www.cisecurity.org/controls/cis-controls-list, read 2026-12-10)
- CISA tells small businesses to patch systems, to fix first the flaws on its Known Exploited Vulnerabilities list, and to turn on automatic updates where possible. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)

### Email authentication and bulk sender rules

- The FTC's small business guide explains three email checks, SPF, DKIM and DMARC, that let receiving mail servers confirm a message really comes from the domain it claims. (https://www.ftc.gov/business-guidance/small-businesses/cybersecurity, September 2025)
- Since February 1, 2024 Google requires every sender to Gmail to set up SPF or DKIM, to send over TLS and to keep its reported spam rate below 0.3%. (https://support.google.com/a/answer/81126?hl=en, read 2026-12-10)
- Since the same date Google requires senders of 5,000 or more messages a day to set up SPF and DKIM and DMARC, to make the visible From domain match, and to offer one-click unsubscribe on marketing mail. (https://support.google.com/a/answer/81126?hl=en, read 2026-12-10)
- Google accepts a DMARC policy of "none" for bulk senders. (https://support.google.com/a/answer/81126?hl=en, read 2026-12-10)
- Yahoo applies matching rules from February 2024: SPF and DKIM and a DMARC policy of at least "none" for bulk senders, one-click unsubscribe honoured within 2 days, and a spam rate below 0.3%. (https://senders.yahooinc.com/best-practices/, read 2026-12-10)
- Since May 5, 2025 Microsoft's Outlook.com requires domains that send more than 5,000 messages a day to pass SPF and DKIM and to publish DMARC, and sends mail that fails to the Junk folder, with outright rejection to follow at a date not yet set. (https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730, read 2026-12-10)

### Phishing and business email compromise

- In BEC, criminals take over or imitate email accounts, phone numbers or video meeting tools to cause an unauthorised transfer of funds. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)
- The FBI notes that voice cloning can be used to request a wire payment. (https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 2025 report, read 2026-12-10)
- The first of CISA's four basic steps for everyone is to recognise phishing and report it. (https://www.cisa.gov/secure-our-world, read 2026-12-10)
- CISA's actions for a small business include training all staff on how to escalate suspicious activity. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)

### Password managers

- CISA says a strong password is at least 16 characters, random, and different for every account. (https://www.cisa.gov/secure-our-world/use-strong-passwords, read 2026-12-10)
- CISA describes a password manager as a tool that creates, stores and fills in passwords and flags weak or reused ones, so that the user remembers only one strong master password. (https://www.cisa.gov/secure-our-world/use-strong-passwords, read 2026-12-10)
- The LastPass breach turned on one master password shared between an employee's personal vault and business vault. (https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined, December 11, 2025)

### Onboarding and offboarding

- CIS Control 5, Account Management, covers who holds user, administrator and service accounts, and CIS Control 6, Access Control Management, covers creating, assigning and revoking access rights. (https://www.cisecurity.org/controls/cis-controls-list, read 2026-12-10)
- SCIM exists so that one system can automatically create and remove a person's accounts in other systems. (https://www.rfc-editor.org/rfc/rfc7644, September 2015)
- In the Snowflake thefts, passwords stolen as long as four years earlier still worked because they had never been changed or switched off. (https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion, June 10, 2024)

### CIS Critical Security Controls and Implementation Group 1

- The CIS Controls version 8.1 are 18 controls made up of 153 detailed actions called Safeguards. (https://www.cisecurity.org/controls/implementation-groups, read 2026-12-10)
- Implementation Group 1 (IG1) is the starting set of 56 Safeguards, which CIS calls "essential cyber hygiene" and aims at small and medium organisations with limited security expertise. (https://www.cisecurity.org/controls/implementation-groups/ig1, read 2026-12-10)
- The 18 controls are: 1 Inventory and Control of Enterprise Assets, 2 Inventory and Control of Software Assets, 3 Data Protection, 4 Secure Configuration of Enterprise Assets and Software, 5 Account Management, 6 Access Control Management, 7 Continuous Vulnerability Management, 8 Audit Log Management, 9 Email and Web Browser Protections, 10 Malware Defenses, 11 Data Recovery, 12 Network Infrastructure Management, 13 Network Monitoring and Defense, 14 Security Awareness and Skills Training, 15 Service Provider Management, 16 Application Software Security, 17 Incident Response Management, 18 Penetration Testing. (https://www.cisecurity.org/controls/cis-controls-list, read 2026-12-10)

### CISA's guidance for small businesses

- CISA's four basic steps for everyone are: recognise and report phishing, use strong passwords, turn on MFA and use a password manager, and keep software updated. (https://www.cisa.gov/secure-our-world, read 2026-12-10)
- CISA gives a small business's chief executive five jobs: build a security culture, name a security program manager, approve the incident response plan, take part in practice exercises, and personally back the MFA rollout. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)
- CISA gives the security program manager four jobs: train all staff, write and keep up the incident response plan, run practice exercises every quarter, and check that everyone uses MFA. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)
- CISA gives the IT lead six jobs: enforce MFA by technical settings, turn on MFA for all administrator accounts, patch, back up and test restores, remove administrator rights from laptops, and turn on disk encryption. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)
- CISA offers vulnerability scanning and web application scanning at no cost to US critical infrastructure organisations, public and private. (https://www.cisa.gov/cyber-hygiene-services, read 2026-12-10)

## 7. Compliance frameworks a SaaS vendor meets

### SOC 2

- SOC (System and Organization Controls) is a set of reports that certified public accountants issue on the controls of a company that provides services to others. (https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services, read 2026-12-10)
- A SOC 2 report covers controls relevant to five categories: security, availability, processing integrity, confidentiality and privacy. (https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services, read 2026-12-10)
- A Type 1 report looks at whether controls are suitably designed at a single point in time, and a Type 2 report tests whether they worked over a period, typically 3 to 12 months. (https://drata.com/grc-central/soc-2/how-much-does-a-soc-2-audit-cost, March 25, 2026)
- What it proves and who asks: the bank regulators' third-party guidance says a bank may review a vendor's SOC reports when it judges the vendor's risk management, and may ask whether the report's scope covers the service being bought. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Cost, source one: Drata puts the auditor's fee for a small to midsize company at $7,500 to $15,000 for Type 1 and $12,000 to $20,000 for Type 2, and total first-year cost at about $25,000 for a small startup (about $28,000 at 25 employees). (https://drata.com/grc-central/soc-2/how-much-does-a-soc-2-audit-cost, March 25, 2026)
- Cost, source two: Vanta puts the audit fee at $10,000 to $50,000 and the all-in cost of a first SOC 2 at $10,000 to $80,000 or more. (https://www.vanta.com/collection/soc-2/soc-2-audit-cost, read 2026-12-10)
- Cost, source three: Secureframe puts the audit alone at about $5,000 to $20,000 for Type 1 and $7,000 to $100,000 for Type 2, with a readiness assessment at about $15,000. (https://secureframe.com/hub/soc-2/audit-cost, read 2026-12-10)
- Time, source one: Drata gives 1 to 3 months for a Type 1 and 6 to 12 months for a Type 2. (https://drata.com/grc-central/soc-2/how-much-does-a-soc-2-audit-cost, March 25, 2026)
- Time, source two: Vanta says preparation before the audit usually takes one to five months. (https://www.vanta.com/collection/soc-2/soc-2-audit-cost, read 2026-12-10)
- Yearly upkeep after the first report runs $15,000 to $40,000 by Drata's estimate. (https://drata.com/grc-central/soc-2/how-much-does-a-soc-2-audit-cost, March 25, 2026)
- Compliance automation vendors: Drata, Vanta and Secureframe each sell software that gathers audit evidence, and each publishes the cost guide cited above. (https://drata.com/grc-central/soc-2/how-much-does-a-soc-2-audit-cost; https://www.vanta.com/collection/soc-2/soc-2-audit-cost; https://secureframe.com/hub/soc-2/audit-cost, read 2026-12-10)

### ISO/IEC 27001:2022

- ISO/IEC 27001:2022 replaced the 2013 edition, and accredited certifiers were given 36 months from the end of the month of publication to move existing certificates to it. (https://iaf.nu/iaf_system/uploads/documents/IAF_MD_26_Transition_requirements_for_ISOIEC_27001-2022_09082022.pdf, August 9, 2022)
- The 2022 edition's control list went from 114 controls in 14 groups to 93 controls in 4 groups, with 11 new controls, 24 merged and 58 updated. (https://iaf.nu/iaf_system/uploads/documents/IAF_MD_26_Transition_requirements_for_ISOIEC_27001-2022_09082022.pdf, August 9, 2022)
- What it proves and who asks: it is an international standard against which an independent body certifies a company, and US bank regulators name certification to international standards as something a bank may review in a vendor. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- An ISO/IEC 27001 certificate or a SOC 2 report is one of the audit routes to Level 2 of the Cloud Security Alliance's public STAR registry. (https://cloudsecurityalliance.org/star, read 2026-12-10)

### NIST Cybersecurity Framework 2.0

- NIST released version 2.0 on February 26, 2024. (https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework, February 26, 2024)
- It has six functions: Govern, Identify, Protect, Detect, Respond and Recover, of which Govern is new in 2.0. (https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework, February 26, 2024)
- Version 2.0 is aimed at all organisations in any sector, not only critical infrastructure such as hospitals and power plants. (https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework, February 26, 2024)
- The FTC describes the framework as free, voluntary and flexible. (https://www.ftc.gov/business-guidance/small-businesses/cybersecurity, September 2025)
- What it proves and who asks: nothing is certified, but US bank examiners point banks to it as a self-assessment tool now that their own tool is retired. (https://www.fdic.gov/news/financial-institution-letters/2024/sunset-ffiec-cybersecurity-assessment-tool, September 5, 2024)

### PCI DSS 4.0.1

- PCI DSS is a set of technical and operational rules for protecting payment card data, and it applies to any organisation that stores, processes or transmits cardholder data, including service providers. (https://www.pcisecuritystandards.org/standards/pci-dss/, read 2026-12-10)
- Version 4.0.1 was published on June 11, 2024 and added no requirements, and version 4.0 was retired on December 31, 2024. (https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1, June 11, 2024)
- The requirements that version 4 had marked as future-dated became mandatory on March 31, 2025. (https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1, June 11, 2024)
- Who asks: bank regulators list PCI compliance reports among the documents a bank's contract may give it the right to receive from a vendor. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)

### HIPAA

- The HIPAA Security Rule requires covered health organisations and their "business associates" (vendors that handle health data for them) to ensure the confidentiality, integrity and availability of electronic health information. (https://www.ecfr.gov/current/title-45/part-164/subpart-C, current to December 1, 2026)
- A health organisation may let a vendor handle electronic health information only after obtaining written assurances, known as a business associate contract, that the vendor will safeguard it. (https://www.ecfr.gov/current/title-45/part-164/subpart-C, current to December 1, 2026)
- After a breach of unsecured health information, a covered organisation must notify affected people without unreasonable delay and no later than 60 calendar days after discovery, and a business associate must notify the covered organisation. (https://www.ecfr.gov/current/title-45/part-164/subpart-D, current to December 1, 2026)
- A proposed overhaul of the Security Rule was published on January 6, 2025 and is not final; secondary reports say the government's target for a final rule has moved to July 2027. (https://www.hipaajournal.com/hipaa-security-rule-update-postponed, read from search results on 2026-12-10)

### FedRAMP

- FedRAMP is the US government-wide program for assessing and authorising the security of cloud services sold to federal agencies, set up in December 2011 and written into law in December 2022. (https://www.fedramp.gov/, read 2026-12-10)
- The law behind FedRAMP expires on December 23, 2027 unless Congress renews it. (https://www.fedramp.gov/, read 2026-12-10)
- FedRAMP's baselines are Low, Moderate and High, and since May 2023 they follow NIST SP 800-53 revision 5. (https://www.fedramp.gov/, read 2026-12-10)
- FedRAMP 20x, a redesign built on automation, began in March 2025, and the program's site shows 571 certified offerings, 44 of them through 20x. (https://www.fedramp.gov/, read 2026-12-10)

## 8. Selling software to US banks

### GLBA Safeguards Rule (16 CFR Part 314)

- The rule requires each covered financial institution to keep a written information security program with administrative, technical and physical safeguards suited to its size and the sensitivity of its customer information. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- The FTC's rule covers financial institutions that are not overseen by a banking regulator, such as mortgage lenders and brokers, finance companies, account servicers, collection agencies and tax preparers. (https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know, read 2026-12-10)
- Banks themselves follow a parallel set of rules, the Interagency Guidelines Establishing Information Security Standards. (https://www.ecfr.gov/current/title-12/part-364, current to December 1, 2026)
- The FTC lists nine required elements: a named Qualified Individual, a written risk assessment, safeguards, regular testing, staff training, oversight of service providers, keeping the program current, a written incident response plan, and a written report to the board at least once a year. (https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know, read 2026-12-10)
- The required safeguards include access controls, an inventory of data and systems, encryption, MFA for anyone accessing an information system, disposal of customer information within two years, change management, and logging of user activity. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- The rule defines MFA as verifying at least two of: something known such as a password, something held such as a token, and something inherent such as a fingerprint. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- A covered institution must choose service providers able to maintain appropriate safeguards, require those safeguards by contract, and reassess the providers from time to time. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- A service provider is any person or entity that receives, maintains, processes or otherwise has access to customer information through services provided directly to a covered financial institution. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- Institutions holding customer information on fewer than 5,000 consumers are exempt from the written risk assessment, the testing schedule, the written incident response plan and the annual board report. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- The main overhaul of the rule was published on December 9, 2021 (86 FR 70304). (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- The breach notification amendment was published on November 13, 2023 and took effect on May 13, 2024. (https://www.federalregister.gov/documents/2023/11/13/2023-24412/standards-for-safeguarding-customer-information, November 13, 2023)
- Under that amendment, a covered institution must notify the FTC as soon as possible and no later than 30 days after discovering that unencrypted customer information of at least 500 consumers was acquired without authorisation. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- Customer information counts as unencrypted for this purpose if the encryption key was also accessed by an unauthorised person. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)

### Bank regulators' rules on vendors

- The banks' own guidelines require each bank to use due diligence in choosing service providers, to require them by contract to protect customer information, and, where its risk assessment calls for it, to monitor them by reviewing audits and test results. (https://www.ecfr.gov/current/title-12/part-364, Appendix B, current to December 1, 2026)
- On June 6, 2023 the OCC, the Federal Reserve and the FDIC issued joint guidance on managing the risks of third-party relationships, replacing each agency's earlier guidance. (https://www.occ.gov/news-issuances/bulletins/2023/bulletin-2023-17.html, June 6, 2023)
- The guidance describes a life cycle of five stages: planning, due diligence and third-party selection, contract negotiation, ongoing monitoring, and termination. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- The guidance lists 14 due diligence topics: strategies and goals, legal and regulatory compliance, financial condition, business experience, key personnel, risk management, information security, management of information systems, operational resilience, incident reporting, physical security, reliance on subcontractors, insurance coverage, and contracts with other parties. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- The guidance says contracts should state that the vendor's work for the bank is subject to regulatory examination and oversight. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- On September 11, 2026 the FDIC, Federal Reserve, NCUA and OCC proposed new principles-based guidance that, if made final, would rescind and replace the 2023 guidance. (https://www.federalreserve.gov/newsevents/pressreleases/bcreg20260911a.htm, September 11, 2026)
- The comment period on that proposal was extended to December 16, 2026, so the 2023 guidance is still in force as of this file's date. (https://www.federalregister.gov/documents/2026/11/18/2026-23416/proposed-third-party-risk-management-guidance-extension-of-comment-period, November 18, 2026)

### FFIEC handbook and the Cybersecurity Assessment Tool

- The FFIEC removed its Cybersecurity Assessment Tool from its website on August 31, 2025, having decided not to update it. (https://www.fdic.gov/news/financial-institution-letters/2024/sunset-ffiec-cybersecurity-assessment-tool, September 5, 2024)
- In its place the agencies point banks to the NIST Cybersecurity Framework 2.0, CISA's Cybersecurity Performance Goals, and industry-developed tools, without requiring any one of them. (https://www.fdic.gov/news/financial-institution-letters/2024/sunset-ffiec-cybersecurity-assessment-tool, September 5, 2024)
- On December 1, 2026 the FDIC asked the public how its IT examinations of banks could focus better on significant technology risks and emerging technologies, with comments due January 15, 2027. (https://www.federalregister.gov/documents/2026/12/01/2026-24372/request-for-information-regarding-information-technology-exams, December 1, 2026)
- The FFIEC IT Examination Handbook is the set of booklets bank examiners use for IT reviews; its site could not be loaded for this file. (https://ithandbook.ffiec.gov/, not loaded on 2026-12-10)

### The 36-hour incident notification rule

- A bank must notify its primary federal regulator as soon as possible and no later than 36 hours after it determines that a "notification incident" has occurred (the OCC's copy of the joint OCC, Federal Reserve and FDIC rule is cited here). (https://www.ecfr.gov/current/title-12/part-53, current to December 1, 2026)
- A notification incident is a computer-security incident that has materially disrupted or degraded, or is reasonably likely to, the bank's ability to carry out operations or deliver services to a material portion of its customers. (https://www.ecfr.gov/current/title-12/part-53, current to December 1, 2026)
- A bank service provider must notify at least one contact named by each affected bank customer as soon as possible when an incident has materially disrupted or degraded its services to that bank, or is reasonably likely to, for four or more hours. (https://www.ecfr.gov/current/title-12/part-53, current to December 1, 2026)
- If the bank has not named a contact, the provider must notify the bank's chief executive and chief information officer. (https://www.ecfr.gov/current/title-12/part-53, current to December 1, 2026)
- The rule was published on November 23, 2021, took effect on April 1, 2022 and had a compliance date of May 1, 2022. (https://www.federalregister.gov/documents/2021/11/23/2021-25510/computer-security-incident-notification-requirements-for-banking-organizations-and-their-bank, November 23, 2021)

### What a bank's vendor due diligence asks for

- SOC report: the guidance says a bank may review SOC reports and independent certifications and consider whether their scope fits the service. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Penetration test: the guidance says assessing the vendor's security program, including its software development process and the results of vulnerability and penetration tests, gives valuable information. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Business continuity: the guidance says a bank should assess the vendor's ability to keep operating through a disruption and recover from it. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Insurance: the guidance says a bank should evaluate whether the vendor has insurance, and gives cybersecurity cover as one example. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Subprocessor list: the guidance says a bank should evaluate how much the vendor relies on subcontractors, where they are, and how the vendor oversees them. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Financial statements: the guidance says a bank should assess the vendor's financial condition. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)
- Incident reporting: the guidance says a bank should review the vendor's processes for reporting and managing incidents. (https://www.federalregister.gov/documents/2023/06/09/2023-12340/interagency-guidance-on-third-party-relationships-risk-management, June 9, 2023)

### Standard questionnaires

- The SIG (Standardized Information Gathering) questionnaire is published by Shared Assessments, comes in a short "Lite" version and a fuller "Core" version, and requires a paid licence. (https://drata.com/learn/assurance/sig-questionnaire-overview, secondary, read 2026-12-10)
- The Cloud Security Alliance's Cloud Controls Matrix, version 4.1, has 197 control objectives in 17 domains, and its companion questionnaire, the CAIQ, is a set of yes or no questions built on it. (https://cloudsecurityalliance.org/research/cloud-controls-matrix, read 2026-12-10)
- A cloud vendor can file a completed CAIQ as a self-assessment in the Cloud Security Alliance's public STAR registry (Level 1). (https://cloudsecurityalliance.org/star, read 2026-12-10)

### Cyber insurance basics

- First-party cover pays the insured company's own costs after an incident, such as legal advice, data recovery, customer notification, lost income, forensic investigation and cyber extortion. (https://www.ftc.gov/business-guidance/small-businesses/cybersecurity/cyber-insurance, read 2026-12-10)
- Third-party cover pays for claims others bring against the company, such as payments to affected consumers, settlements, and the cost of lawsuits and regulatory inquiries. (https://www.ftc.gov/business-guidance/small-businesses/cybersecurity/cyber-insurance, read 2026-12-10)
- The FTC says a policy should cover data breaches, attacks on the company's own network, and attacks on data held by its vendors. (https://www.ftc.gov/business-guidance/small-businesses/cybersecurity/cyber-insurance, read 2026-12-10)

### State privacy laws and GDPR in brief

- California's CCPA applies to a for-profit business that does business in California and meets any one of three tests: gross annual revenue of $26.625 million or more (the figure in effect from January 1, 2025), handling the personal information of 100,000 or more California residents or households, or earning 50% or more of revenue from selling or sharing personal information. (https://cppa.ca.gov/faq.html, read 2026-12-10)
- The CCPA defines personal information as information that identifies, relates to, or could reasonably be linked with a person or household. (https://oag.ca.gov/privacy/ccpa, read 2026-12-10)
- The CCPA gives consumers rights to know, delete, correct, opt out of sale or sharing, and limit the use of sensitive personal information. (https://oag.ca.gov/privacy/ccpa, read 2026-12-10)
- Under the CCPA the business, not its service provider, is responsible for answering consumer requests. (https://oag.ca.gov/privacy/ccpa, read 2026-12-10)
- All 50 states, the District of Columbia, Guam, Puerto Rico and the Virgin Islands have laws requiring notice to individuals when their personal information is breached. (https://www.ncsl.org/technology-and-communication/security-breach-notification-laws, updated January 17, 2022)
- The GDPR defines personal data as any information relating to an identified or identifiable living person. (https://gdpr-info.eu/art-4-gdpr/, text of Regulation (EU) 2016/679, read 2026-12-10)
- A controller decides the purposes and means of processing personal data, and a processor processes personal data on the controller's behalf. (https://gdpr-info.eu/art-4-gdpr/, read 2026-12-10)
- The GDPR applies to a company outside the EU when it offers goods or services to people in the EU or monitors their behaviour there. (https://gdpr-info.eu/art-3-gdpr/, read 2026-12-10)
- A data processing agreement is the contract the GDPR requires between controller and processor, and it must bind the processor to act only on documented instructions, keep data confidential and secure, help with individuals' requests, delete or return data at the end, and allow audits. (https://gdpr-info.eu/art-28-gdpr/, read 2026-12-10)
- A processor needs the controller's prior written permission before using another processor (a subprocessor). (https://gdpr-info.eu/art-28-gdpr/, read 2026-12-10)
- A controller must notify its data protection authority of a personal data breach within 72 hours of becoming aware of it, where feasible, unless the breach is unlikely to put people at risk. (https://gdpr-info.eu/art-33-gdpr/, read 2026-12-10)
- A processor must notify the controller without undue delay after becoming aware of a breach. (https://gdpr-info.eu/art-33-gdpr/, read 2026-12-10)
- The top level of GDPR fines is up to 20 million euros or 4% of worldwide annual turnover, whichever is higher. (https://gdpr-info.eu/art-83-gdpr/, read 2026-12-10)

## 9. Incident response

### NIST SP 800-61, revision 3

- NIST published revision 3, "Incident Response Recommendations and Considerations for Cybersecurity Risk Management", on April 3, 2025, replacing revision 2 of August 2012. (https://csrc.nist.gov/pubs/sp/800/61/r3/final, April 2025)
- The older revision 2 used a four-phase cycle: preparation; detection and analysis; containment, eradication and recovery; and post-incident activity. (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf, April 2025)
- Revision 3 replaces that cycle with a model built on the six functions of the Cybersecurity Framework 2.0. (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf, April 2025)
- In the new model Govern, Identify and Protect are preparation that goes on all the time, and Detect, Respond and Recover are the incident response itself. (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf, April 2025)
- NIST's reason for the change is that incidents are now frequent, can take weeks or months to recover from, and yield lessons that should be shared as soon as they are learned, not saved for the end. (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf, April 2025)
- NIST says an organisation may still use whichever incident response life cycle model suits it best. (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf, April 2025)

### What a small company's plan contains

- The Safeguards Rule lists seven things a written incident response plan must address: its goals; the internal process for responding; clear roles, responsibilities and decision-making authority; internal and external communications; how identified weaknesses will be fixed; documentation and reporting of events; and review of the plan after an event. (https://www.ecfr.gov/current/title-16/part-314, section 314.4(h), current to December 1, 2026)
- CISA's small business guidance has the plan written by the security program manager, approved by the chief executive, and reviewed every quarter and after every incident or near miss. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)

### Breach notification duties in outline

- To the FTC under the Safeguards Rule: within 30 days, for unencrypted customer information of 500 or more consumers. (https://www.ecfr.gov/current/title-16/part-314, current to December 1, 2026)
- From a bank to its regulator: within 36 hours of determining a notification incident. (https://www.ecfr.gov/current/title-12/part-53, current to December 1, 2026)
- From a bank service provider to its bank customers: as soon as possible when services are disrupted for four or more hours. (https://www.ecfr.gov/current/title-12/part-53, current to December 1, 2026)
- To individuals under state law: every state has its own breach notice law, with its own definitions and deadlines. (https://www.ncsl.org/technology-and-communication/security-breach-notification-laws, updated January 17, 2022)
- Under the GDPR: the controller to the authority within 72 hours, and the processor to the controller without undue delay. (https://gdpr-info.eu/art-33-gdpr/, read 2026-12-10)
- Under HIPAA: to affected individuals within 60 calendar days of discovery. (https://www.ecfr.gov/current/title-45/part-164/subpart-D, current to December 1, 2026)
- Public companies: the SEC requires a filing (Form 8-K, Item 1.05) generally within four business days after the company decides a cybersecurity incident is material. (https://www.sec.gov/newsroom/press-releases/2023-139, July 26, 2023)
- Critical infrastructure: a 2022 federal law (CIRCIA) will require covered entities to report cyber incidents to CISA within 72 hours and ransom payments within 24 hours, but the rule is still only proposed and reporting is not yet mandatory. (https://www.cisa.gov/topics/cyber-threats-and-advisories/information-sharing/cyber-incident-reporting-critical-infrastructure-act-2022-circia, read 2026-12-10)

### Tabletop exercises

- A tabletop exercise is a guided discussion in which a team talks through how it would handle a made-up threat scenario. (https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages, read 2026-12-10)
- CISA publishes more than 100 ready-made tabletop exercise packages, each with objectives, a scenario, discussion questions, slide decks, feedback forms and an after-action report template. (https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages, read 2026-12-10)
- CISA's small business guidance has the security program manager host a tabletop exercise every quarter, with the chief executive and senior leaders taking part. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)

## 10. Learning resources for a founder

Cost notes: "free to read" means the page or file opened without payment on 2026-12-10.

- CISA, "Cyber Guidance for Small Businesses": a role-by-role list of actions for the chief executive, the security lead and the IT lead; free to read. (https://www.cisa.gov/cyber-guidance-small-businesses, read 2026-12-10)
- FTC, "Cybersecurity for Small Business" (September 2025): short plain-language lessons on basics, email authentication, vendor security, cyber insurance, phishing and ransomware; free to read. (https://www.ftc.gov/business-guidance/small-businesses/cybersecurity, September 2025)
- FTC, "FTC Safeguards Rule: What Your Business Needs to Know": the regulator's own plain-language walk through the nine required elements; free to read. (https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know, read 2026-12-10)
- NIST, "Cybersecurity Framework 2.0: Small Business Quick-Start Guide" (SP 1300), by Daniel Eliot, February 26, 2024: a starter guide to the six functions for small organisations; free download. (https://www.nist.gov/publications/nist-cybersecurity-framework-20-small-business-quick-start-guide, February 26, 2024)
- Center for Internet Security, "CIS Critical Security Controls v8.1": the 18 controls and the 56-Safeguard IG1 starting set; download offered by CIS, price not stated on the page. (https://www.cisecurity.org/controls/v8-1, read 2026-12-10)
- OWASP, "Top 10:2025": the ten most serious web application risks with examples; free to read. (https://top10.owasp.org/2025, read 2026-12-10)
- OWASP, "Cheat Sheet Series": short practical guides on single topics such as password storage; free to read. (https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html, read 2026-12-10)
- OWASP, "Application Security Verification Standard 5.0.0" (May 30, 2025): a checklist of security requirements to hand to developers or testers; free under an open licence. (https://asvs.owasp.org/, read 2026-12-10)
- Verizon, "2026 Data Breach Investigations Report" executive summary: the yearly evidence base on how breaches happen, with industry pages; free PDF. (https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf, May 19, 2026)
- Ross Anderson, "Security Engineering: A Guide to Building Dependable Distributed Systems", third edition (Wiley, 2020): the standard textbook on how real systems fail; the author's page offers the chapters as free downloads, and the printed book is sold by Wiley at a price not checked. (https://www.cl.cam.ac.uk/~rja14/book.html, read 2026-12-10)
- Heather Adkins, Betsy Beyer, Paul Blankinship, Ana Oprea, Piotr Lewandowski and Adam Stubblefield, "Building Secure and Reliable Systems" (Google): how a large engineering organisation designs for security; free to read online. (https://google.github.io/building-secure-and-reliable-systems/raw/toc.html, read 2026-12-10)
- Feross Aboukhadijeh, Stanford CS 253 "Web Security" (Fall 2021): a university course on web attacks and defences; slides are posted publicly. (https://web.stanford.edu/class/cs253/, read 2026-12-10)
- NIST, SP 800-61 revision 3 (April 2025): the current federal guide to incident response; free PDF. (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf, April 2025)
- CISA, "Tabletop Exercise Packages": more than 100 ready-made practice scenarios with slides and templates; no fee stated on the page. (https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages, read 2026-12-10)
- NIST, SP 800-63B-4 (July 2025): the source text for current password and MFA rules; free to read. (https://pages.nist.gov/800-63-4/sp800-63b.html, August 26, 2025)
- Adam Shostack, "Threat Modeling: Designing for Security in an AI World", second edition: the main book on threat modelling; the author's page says it goes on sale February 2, 2027, price not checked. (https://shostack.org/books/threat-modeling-book, read 2026-12-10)

## Not confirmed

Method limit: the web search allowance for this session ran out part-way through. From section 6 onward, facts were checked only by loading known pages directly, so a few items that needed a fresh search are listed here instead of in the body.

- IBM 2026, US average and time to contain: one search summary gave a US average breach cost of $11.5 million and a healthcare average of $6.64 million, but neither figure appears on the IBM pages loaded, and the healthcare line called it the "thirteenth" straight year at the top, which does not fit IBM's earlier counts. The mean time to identify and contain a breach was not found on any loaded page.
- IBM 2026, AI figure: IBM's press release says AI-enabled breaches averaged $6 million, while IBM's report page attaches $6 million to "model inversion" attacks ($6.07 million in IBM's own article); two news outlets reported $6 million as the global average, which conflicts with IBM's $4.99 million.
- IC3 2025 report release date: press coverage gives April 6 or April 7, 2026; the PDF itself was not checked for a date.
- Verizon DBIR dataset dates: the report page says November 1, 2024 to October 31, 2025, while the executive summary's welcome text says "Oct 2024 through Nov 2025".
- Google 2019 MFA study: the figures for on-device prompts (reported as 100% of bots, 99% of bulk phishing, 90% of targeted attacks) could not be tied to the right method, because the blog post's body did not load and the search quotation was cut off. The text message and security key figures in section 3 also come from the search engine's quotation of the post, not a full load.
- Change Healthcare: the 192.7 million figure and the $2.87 billion cost come from HIPAA Journal, not from HHS or a UnitedHealth filing; the HHS page returned an access error.
- MOVEit: there is no official victim count; the Emsisoft tally is a private firm's count from public notices. A search summary dated the same tally May 15, 2024 with 2,771 organisations; the loaded page says 2,773 as of June 28, 2024.
- OWASP Top 10:2025 release date: the OWASP site does not state one. Secondary sources say a release candidate was announced November 6, 2025 and the final version followed in January 2026.
- SSDF 1.2 (SP 800-218 revision 1): still a draft as of a NIST presentation dated May 20, 2026; no later status was found.
- TLS usage shares: no current figure for the share of traffic on TLS 1.3 or with post-quantum key agreement could be loaded (Qualys SSL Pulse returned no numbers and Cloudflare Radar refused the request).
- EU-US Data Privacy Framework: the adequacy decision date (reported as July 10, 2023) and the self-certification process could not be read from the official pages, which returned only a title.
- CIS IG1 Safeguard list: the count of 56 is confirmed, but the list of the 56 individual Safeguards could not be loaded as text, so it is not reproduced. The counts for IG2 and IG3 were also not shown as text.
- ISO/IEC 27001:2022 dates: ISO's own pages returned an access error. The publication date (widely given as October 25, 2022) and the resulting transition deadline (October 31, 2025) are not confirmed from ISO; the IAF document confirms only the 36-month rule. The control counts come from the IAF document's note on ISO/IEC 27002:2022.
- SOC 2 definition and Type 1 and Type 2: the AICPA pages loaded do not define the report types, so those definitions are cited to Drata, a vendor.
- SOC 2 cost: the three vendor sources disagree widely (first-year totals from about $10,000 to $350,000) and all three sell compliance software.
- Penetration test cost: all figures are from vendors; no neutral survey was found.
- SIG questionnaire: the Shared Assessments site required a sign-in. Secondary sources disagree on size: SIG Core is given as 825, 850 or 855 questions, SIG Lite as 126 or 150, and the number of risk domains as 17, 18, 19 or 21.
- CAIQ: the number of questions was not stated on the pages loaded.
- State comprehensive privacy laws: the count of states with such laws could not be read from the IAPP tracker (last updated November 30, 2026), whose chart did not load as text. Whether the CCPA exempts information already covered by GLBA was not stated on the two California pages loaded.
- The California Attorney General's CCPA page still shows the older $25 million revenue threshold, while the California Privacy Protection Agency's page shows $26.625 million from January 1, 2025.
- HIPAA Security Rule overhaul: the "July 2027" target is from secondary reports of mid-2026; the HHS page returned an access error.
- FFIEC: the FFIEC's own press page and the IT Examination Handbook site returned access errors, so the retirement of the assessment tool is cited to the FDIC's letter and the handbook's booklet list is not given.
- The 2023 third-party guidance may be replaced soon: the proposal's comment period closes December 16, 2026 and no final version exists yet.
- FBI's public BEC advice page returned an access error, so specific FBI tips (such as confirming payment changes by phone) are not quoted.
- Bug bounty totals: no yearly payout total was found on a loaded page.
- NCSL's page on state breach notification laws was last updated January 17, 2022; no newer primary count was loaded.
- Resource prices: prices for the Anderson and Shostack books and for the CIS Controls download were not checked.
