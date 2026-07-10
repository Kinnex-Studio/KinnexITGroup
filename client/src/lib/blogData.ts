import { Shield, Wifi, Cloud, Phone, Monitor, Lock, MapPin, Laptop, KeyRound } from "lucide-react";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  icon: any;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "essential-eight-cybersecurity-checklist-perth-healthcare",
    title: "The Essential Eight Cybersecurity Checklist for Perth Healthcare Practices",
    excerpt: "A practical, plain-English guide to implementing the Australian Government's Essential Eight framework in your medical centre, dental practice, or allied health clinic — protecting patient data without disrupting patient care.",
    category: "Cybersecurity",
    date: "11 July 2026",
    readTime: "12 min read",
    icon: Shield,
    content: `## Why the Essential Eight Matters for Healthcare

Healthcare is the **most breached industry in Australia**. The Office of the Australian Information Commissioner (OAIC) reports that 22% of all notifiable data breaches occur in the health sector — more than any other industry, including finance and government.

Patient records are worth significantly more on the dark web than credit card numbers. A single Medicare number, combined with a patient's name, date of birth, and medical history, can be used for identity theft, insurance fraud, and targeted scams.

The **Essential Eight** is a set of baseline cybersecurity strategies developed by the Australian Signals Directorate (ASD) specifically to help organisations protect themselves against the most common cyber threats. It's not optional guidance — it's increasingly becoming the minimum standard that insurers, regulators, and professional bodies expect.

---

## The Eight Controls — Explained for Healthcare

### 1. Application Control (Whitelisting)

**What it means:** Only approved software can run on your practice computers. Everything else is blocked by default.

**Why it matters for healthcare:** Ransomware often enters through staff accidentally running malicious files disguised as legitimate documents. If your systems only allow approved applications (Best Practice, Medical Director, Microsoft Office, your browser), malware simply cannot execute.

**What to implement:**
- Deploy application whitelisting on all clinical workstations
- Maintain an approved software list (practice management, billing, pathology viewers)
- Block execution from user-writable directories (Downloads, Temp, Desktop)
- Review and update the whitelist monthly

---

### 2. Patch Applications

**What it means:** Keep all software updated — especially web browsers, Microsoft Office, PDF readers, and Java.

**Why it matters for healthcare:** Unpatched software is the most common entry point for attackers. Healthcare practices often delay updates because they fear breaking practice management software integrations. This creates dangerous windows of vulnerability.

**What to implement:**
- Patch internet-facing applications within 48 hours of release
- Patch other applications within two weeks
- Remove or disable applications that are no longer supported (e.g., old Java versions)
- Test patches against your practice management software before broad deployment
- Automate patching where possible using tools like Microsoft Intune or WSUS

---

### 3. Configure Microsoft Office Macros

**What it means:** Disable or restrict Microsoft Office macros — small programs embedded in Word and Excel files that attackers frequently exploit.

**Why it matters for healthcare:** Phishing emails targeting healthcare staff often contain Word documents with malicious macros (e.g., "Updated Medicare Schedule" or "Patient Referral Attached"). When a staff member enables macros, malware installs silently.

**What to implement:**
- Block all macros from the internet (default in Microsoft 365)
- Only allow macros in documents from trusted locations (your practice server)
- Disable macros for users who don't need them (most clinical staff)
- Log and alert on any macro execution attempts

---

### 4. User Application Hardening

**What it means:** Configure web browsers and other applications to block risky features like Flash, Java in browsers, and malicious ads.

**Why it matters for healthcare:** Staff browse the web for medical references, pathology results, and Medicare services. Malicious advertisements (malvertising) and compromised websites can exploit browser vulnerabilities to install malware — even without clicking anything.

**What to implement:**
- Block Flash and Java in all web browsers
- Configure browsers to block ads and pop-ups
- Disable unnecessary browser extensions
- Block PowerShell and scripting for standard users
- Use a DNS filtering service to block known malicious domains

---

### 5. Restrict Administrative Privileges

**What it means:** Only give admin access to people who genuinely need it — and never use admin accounts for email or web browsing.

**Why it matters for healthcare:** If a receptionist's account gets compromised and that account has admin privileges, the attacker has full access to your entire network, patient database, and backup systems. Most clinical staff need standard user accounts only.

**What to implement:**
- Audit all accounts with admin privileges (you'll likely find too many)
- Create separate admin accounts for IT tasks (not used for daily work)
- Remove local admin rights from all clinical workstations
- Implement just-in-time admin access for when it's genuinely needed
- Review admin accounts quarterly

---

### 6. Patch Operating Systems

**What it means:** Keep Windows (or macOS) updated on all computers and servers.

**Why it matters for healthcare:** Operating system vulnerabilities are regularly exploited in targeted attacks against healthcare. The WannaCry ransomware that crippled the UK's NHS in 2017 exploited a Windows vulnerability that had a patch available for months.

**What to implement:**
- Patch internet-facing systems within 48 hours
- Patch all other systems within two weeks
- Replace any systems running unsupported operating systems (Windows 7, Server 2012)
- Schedule automatic updates outside of clinic hours
- Maintain a hardware register so nothing gets missed

---

### 7. Multi-Factor Authentication (MFA)

**What it means:** Require a second form of verification (phone app, hardware key) in addition to passwords for all important systems.

**Why it matters for healthcare:** Stolen passwords are involved in over 80% of data breaches. If a staff member's password is compromised through phishing or a data leak, MFA prevents the attacker from accessing your systems — even with the correct password.

**What to implement:**
- Enable MFA on Microsoft 365 / Google Workspace (all users, no exceptions)
- Enable MFA on your practice management system (if supported)
- Enable MFA on remote access (VPN, Splashtop, RDP)
- Use authenticator apps (Microsoft Authenticator, Google Authenticator) — avoid SMS where possible
- Register backup MFA methods for each user

---

### 8. Regular Backups

**What it means:** Back up all important data regularly, store copies offsite, and test that you can actually restore from them.

**Why it matters for healthcare:** Ransomware specifically targets healthcare because practices will pay to recover patient data. If your backups are solid, tested, and stored separately from your network, you can recover without paying — and without losing patient records.

**What to implement:**
- Back up daily (at minimum) using Veeam or equivalent enterprise solution
- Store at least one backup copy offsite or in the cloud
- Keep backups disconnected from your main network (air-gapped or immutable)
- Test restoration quarterly — actually restore files and verify they work
- Maintain at least 3 months of backup history (for detecting delayed attacks)

---

## Maturity Levels — Where Should Your Practice Be?

The Essential Eight uses a maturity model from Level 0 (not implemented) to Level 3 (fully optimised):

| Level | What it means | Who should target this |
|-------|--------------|----------------------|
| **Level 0** | Not aligned | Nobody — this is the danger zone |
| **Level 1** | Partly aligned | Minimum for all healthcare practices |
| **Level 2** | Mostly aligned | Recommended for practices with 10+ staff |
| **Level 3** | Fully aligned | Large practices, day surgery, pathology |

Most Perth healthcare practices should be targeting **Maturity Level 1 as a minimum**, with a roadmap to Level 2 within 12 months. Your cyber insurance provider is increasingly likely to ask about your Essential Eight maturity level at renewal.

---

## Getting Started — A Practical Roadmap

You don't need to implement everything at once. Here's a prioritised approach for healthcare practices:

**Month 1-2: Quick Wins**
- Enable MFA on Microsoft 365 and email (biggest single risk reduction)
- Enable automatic Windows updates
- Remove unnecessary admin accounts
- Verify your backup is running and test a restore

**Month 3-4: Foundation**
- Deploy application whitelisting on clinical workstations
- Implement automated patch management
- Configure Office macro restrictions
- Set up DNS filtering

**Month 5-6: Hardening**
- Complete browser hardening across all machines
- Implement separate admin accounts
- Move to immutable/air-gapped backups
- Document your security posture for insurance and compliance

---

## How Kinnex IT Group Can Help

We specialise in implementing the Essential Eight for Perth healthcare practices. Our approach:

1. **Free assessment** — We review your current state against all eight controls
2. **Gap analysis** — Clear report showing where you are vs. where you need to be
3. **Prioritised roadmap** — Practical implementation plan that doesn't disrupt patient care
4. **Implementation** — We do the technical work, scheduled around your clinic hours
5. **Ongoing management** — Continuous monitoring, patching, and quarterly reviews

We understand practice management software, patient data obligations, and the reality of running a busy clinic. We won't break your systems or disrupt your workflow.

**Book a free Essential Eight assessment:** [Contact us](/contact) or call 1300 744 908.`,
  },
  {
    slug: "3cx-phone-system-guide-perth-business",
    title: "Why Perth Businesses Are Switching to 3CX Phone Systems",
    excerpt: "A guide to modern business phone systems — how 3CX saves money, improves flexibility, and gives your team professional communications without the old-school PBX hardware.",
    category: "Communications",
    date: "8 July 2026",
    readTime: "8 min read",
    icon: Phone,
    content: `## The End of Traditional Phone Systems

If your business still runs on a traditional PBX or an aging NEC/Panasonic system, you're paying too much and getting too little. Modern cloud-based phone systems like 3CX deliver enterprise-grade communications at a fraction of the cost — with features that old hardware simply cannot match.

---

## What is 3CX?

3CX is a software-based phone system (IP PBX) that runs on your server, in the cloud, or hosted by your IT provider. It replaces traditional phone hardware with a flexible platform that handles voice calls, video conferencing, live chat, SMS, and WhatsApp — all from one system.

**Key advantages for Perth businesses:**
- **70% lower phone bills** compared to traditional systems
- **Work from anywhere** — desk phone, mobile app, or web browser
- **No per-user licensing fees** (unlike Microsoft Teams Phone)
- **Australian data sovereignty** — host locally in Perth
- **Integration** with your CRM, helpdesk, and practice management software

---

## Who Should Consider 3CX?

3CX is ideal for businesses with 5-200 staff who need:
- Professional call handling (IVR, queues, ring groups)
- Multi-site connectivity
- Remote/hybrid worker support
- Call recording for compliance
- Integration with business software

---

## How Kinnex IT Group Deploys 3CX

We handle the entire process:

1. **Assessment** — Review your current phone setup, call volumes, and requirements
2. **Design** — Configure call flows, IVR menus, ring groups, and integrations
3. **Number porting** — Move your existing numbers seamlessly (no downtime)
4. **Deployment** — Install desk phones, configure mobile apps, train your team
5. **Ongoing support** — Monitor, update, and adjust as your business grows

**Typical setup time:** 2-3 weeks from go-ahead to go-live.

---

## Ready to Upgrade?

Book a free phone system assessment with Kinnex IT Group. We'll review your current setup, show you what 3CX can do, and provide a clear quote — no obligation.

[Contact us](/contact) or call 1300 744 908.`,
  },
  {
    slug: "veeam-backup-strategy-small-business",
    title: "Backup Done Right: Why We Use Veeam for Every Client",
    excerpt: "Your backup is your last line of defence against ransomware, hardware failure, and human error. Here's why we chose Veeam as our standard and how we implement it for Perth businesses.",
    category: "Data Protection",
    date: "5 July 2026",
    readTime: "6 min read",
    icon: Cloud,
    content: `## Why Backup Matters More Than Ever

Ransomware attacks against Australian businesses increased 45% in 2025. The average ransom demand for SMBs is now $250,000 AUD. But here's the thing — if your backup strategy is solid, you don't need to pay. You restore and move on.

The problem? Most small business backups are either not running, not tested, or not stored safely. We've seen it countless times: a business thinks they're backed up, until the day they need to restore and discover their backup failed months ago.

---

## Why Veeam?

We standardise on Veeam Backup & Replication for every client because:

- **Reliability** — 99.9% successful backup rate across our client base
- **Speed** — Instant VM recovery means minutes of downtime, not days
- **Immutability** — Backups that ransomware cannot encrypt or delete
- **Flexibility** — Physical, virtual, cloud, Microsoft 365 — all in one platform
- **Verification** — Automated restore testing proves your backup actually works

---

## Our Standard Backup Architecture

For every Kinnex IT Group client, we implement:

1. **Local backup** — Fast recovery for everyday issues (deleted files, failed updates)
2. **Offsite copy** — Protection against fire, theft, or site-wide disasters
3. **Immutable retention** — Backups that cannot be modified or deleted for 30+ days
4. **Automated testing** — Monthly restore verification with screenshot proof
5. **Monitoring** — 24/7 alerting if any backup job fails

---

## The 3-2-1-1-0 Rule

We follow the modern backup best practice:
- **3** copies of your data
- **2** different storage types
- **1** copy offsite
- **1** copy immutable (air-gapped)
- **0** errors (verified restores)

---

## What Does It Cost?

Veeam backup is included in our Kinnex Complete and Kinnex Secure managed service plans. For ad-hoc clients, backup solutions start from $15/server/month for monitoring, with full managed backup from $50/server/month.

[Contact us](/contact) for a backup assessment — we'll check what you have, identify gaps, and show you what proper protection looks like.`,
  },
  {
    slug: "how-to-choose-managed-it-provider-perth",
    title: "How to Choose a Managed IT Provider in Perth: The 2026 Checklist",
    excerpt: "Not all IT providers are equal. Here's a practical checklist for Perth business owners evaluating managed service providers — what to look for, what to avoid, and the questions most people forget to ask.",
    category: "Local IT Support",
    date: "3 July 2026",
    readTime: "9 min read",
    icon: MapPin,
    content: `## Why Choosing the Right IT Provider Matters

Your IT provider isn't just a vendor — they hold the keys to your business. They have access to your data, your email, your financial systems, and your client records. Choosing the wrong one can mean downtime, data loss, or worse — a breach that damages your reputation.

Perth has over 200 managed service providers ranging from one-person operations to national corporations. Here's how to separate the professionals from the pretenders.

---

## The Essential Checklist

### 1. Local Presence & Response Times

**Ask:** "Where is your team based? What's your average response time for critical issues?"

Perth's isolation means remote-only providers often can't deliver when it counts. Look for:
- Office in Perth metro area
- Guaranteed response times in the SLA (not just "best effort")
- On-site support available same-day for critical issues
- After-hours emergency support with a real person answering

---

### 2. Transparent Pricing

**Ask:** "Can you give me a fixed monthly price per user? What's included and what's extra?"

The most common complaint about IT providers is surprise bills. Look for:
- Published or clearly documented pricing (per-user/month is the standard)
- A clear list of what's included vs. what's an add-on
- No long-term lock-in contracts (month-to-month shows confidence)
- Transparent project pricing for one-off work

**Red flags:** "We'll need to do an assessment before we can quote" (for basic services), minimum 3-year contracts, vague inclusions like "reasonable support."

---

### 3. Security Credentials

**Ask:** "Are you aligned to the Essential Eight? What security certifications do you hold?"

Your IT provider's security posture directly affects yours. Look for:
- Essential Eight alignment (at minimum Level 1)
- Cyber insurance (ask to see the certificate)
- Security-specific certifications (ISO 27001, SOC 2)
- A documented incident response plan

---

### 4. Proactive vs. Reactive

**Ask:** "What do you do to prevent problems before they happen?"

A good IT provider should be preventing issues, not just fixing them. Look for:
- 24/7 monitoring and alerting
- Automated patch management
- Regular health checks and reporting
- Quarterly business reviews (QBRs)
- Proactive hardware lifecycle management

---

### 5. Scalability & Breadth of Services

**Ask:** "Can you handle everything — phones, network, security, cloud, and web — or will I need multiple vendors?"

A true one-stop-shop means one number to call and no gaps between services. Look for:
- Managed IT support (helpdesk, on-site, remote)
- Cybersecurity (Essential Eight, endpoint protection)
- Phone systems (3CX, VoIP)
- Network infrastructure (Wi-Fi, switches, firewalls)
- Cloud services (Microsoft 365, Azure, AWS)
- Backup & disaster recovery (Veeam)
- Web development and hosting

---

### 6. Client References & Track Record

**Ask:** "Can I speak to two or three clients in a similar industry to mine?"

Any provider can make promises on their website. Real clients will tell you what it's actually like. Look for:
- Willing to provide references
- Google reviews above 4.5 stars
- Case studies from businesses your size
- Longevity — how long have their clients stayed?

---

### 7. Onboarding & Transition Process

**Ask:** "What does the first 30 days look like?"

Switching IT providers is stressful. A professional MSP will have:
- Documented onboarding checklist
- Full network audit in the first week
- Password and credential handover process
- Communication plan for your staff

---

## Questions Most People Forget to Ask

1. **"Who owns our data if we leave?"** — Ensure you retain full ownership.
2. **"What happens if your business closes?"** — Ask about their continuity plan.
3. **"How do you handle staff turnover?"** — High turnover means constant re-explaining.
4. **"What's your escalation path?"** — Know who to call when the helpdesk can't solve it.
5. **"Do you have cyber insurance?"** — If they cause a breach, can they cover damages?

---

## Why Perth Businesses Choose Kinnex IT Group

We built Kinnex IT Group specifically to address the gaps in the Perth MSP market:

- **Transparent pricing** — published rates, no surprises, month-to-month
- **Local team** — based in Perth, on-site same-day for critical issues
- **One-stop-shop** — IT, security, phones, network, web, and software under one roof
- **20+ years experience** — we've seen it all and fixed it all
- **Essential Eight aligned** — security built into everything we do

**Ready to compare?** [Book a free IT assessment](/contact) — no obligation, no pressure.`,
  },
  {
    slug: "remote-work-security-checklist-perth-smb",
    title: "The Remote Work Security Checklist Every Perth SMB Needs in 2026",
    excerpt: "Hybrid and remote work are here to stay. But most Perth businesses haven't updated their security to match. Here's a practical checklist to protect your team, data, and clients — wherever your staff are working from.",
    category: "Cybersecurity",
    date: "28 June 2026",
    readTime: "10 min read",
    icon: Laptop,
    content: `## Remote Work Changed Everything — Except Most Security Policies

Three years after the pandemic normalised remote work, most Perth SMBs still operate with security policies designed for an office-only world. Staff are accessing client data from home Wi-Fi, personal devices, and coffee shop networks — often without any additional protection.

The result? A 67% increase in successful phishing attacks against remote workers, and a growing number of data breaches traced back to unsecured home networks.

---

## Device Security

### Company-Managed Devices

- All laptops enrolled in Microsoft Intune or equivalent MDM
- Full-disk encryption enabled (BitLocker for Windows, FileVault for Mac)
- Automatic screen lock after 5 minutes of inactivity
- Local admin rights removed from all standard users
- Endpoint Detection & Response (EDR) installed and monitored
- Automatic OS and application patching enabled
- Remote wipe capability configured and tested

### Personal Devices (BYOD)

- Conditional access policies restrict what personal devices can access
- Company data isolated in managed apps (Microsoft 365 MAM policies)
- Minimum device requirements enforced (OS version, encryption, PIN)
- Clear BYOD policy signed by all staff

---

## Network Security

### Home Network Basics

- Staff instructed to change default router passwords
- WPA3 (or minimum WPA2) encryption required on home Wi-Fi
- VPN or Zero Trust Network Access (ZTNA) required for company resources
- Split tunnelling disabled — all traffic routes through company security stack

### Public Networks

- Policy: never connect to public Wi-Fi without VPN active
- Always-on VPN configured on company devices
- Mobile hotspot provided as alternative to public Wi-Fi
- DNS filtering active regardless of network location

---

## Identity & Access

### Multi-Factor Authentication (MFA)

- MFA enabled on ALL cloud services (Microsoft 365, CRM, accounting)
- Authenticator app preferred over SMS (SIM-swap resistant)
- Hardware security keys issued for admin accounts
- MFA fatigue protection enabled (number matching)

### Password & Access Policies

- Company password manager deployed (1Password, Keeper, or Bitwarden)
- Privileged accounts separated from daily-use accounts
- Access reviews conducted quarterly
- Immediate access revocation process for departing staff
- Conditional access: block logins from unexpected countries

---

## Data Protection

### Cloud Storage & Sharing

- Company data stored in approved platforms only (OneDrive, SharePoint)
- External sharing restricted or requiring approval
- Sensitivity labels applied to confidential documents
- Data Loss Prevention (DLP) policies active
- Personal cloud storage blocked for work data

### Email Security

- Advanced threat protection enabled (Safe Links, Safe Attachments)
- External email banner displayed on all inbound external emails
- DMARC, DKIM, and SPF configured and enforced
- Phishing simulation training conducted quarterly

---

## Communication Security

- Company-approved platforms only (Teams, 3CX) — no personal WhatsApp for work
- Meeting passwords/lobby enabled by default
- 3CX mobile app deployed for business calls (keeps personal number private)
- Retention policies set for compliance requirements

---

## Quick-Start Priority List

If you can only do five things this week:

1. **Enable MFA everywhere** — biggest single risk reduction
2. **Deploy endpoint protection** (EDR) on all devices
3. **Enable full-disk encryption** on all laptops
4. **Set up a password manager** for the whole team
5. **Configure conditional access** to block logins from unexpected locations

---

## How Kinnex IT Group Helps

We secure remote and hybrid Perth businesses every day:

1. **Assessment** — We audit your current remote work security posture
2. **Gap analysis** — Clear report showing risks and priorities
3. **Implementation** — We deploy the tools and policies
4. **Training** — Staff security awareness training tailored to your industry
5. **Ongoing monitoring** — 24/7 alerting and response, wherever your team works

All included in our Kinnex Complete and Kinnex Secure plans.

**Book a free remote work security assessment:** [Contact us](/contact) or call 1300 744 908.`,
  },
  {
    slug: "why-local-it-support-matters-perth",
    title: "Why Local IT Support Still Matters: The Case for Perth-Based Providers",
    excerpt: "In an era of remote everything, here's why having a local IT partner in Perth delivers better outcomes than offshore helpdesks or eastern-states providers — especially when things go wrong.",
    category: "Local IT Support",
    date: "21 June 2026",
    readTime: "7 min read",
    icon: KeyRound,
    content: `## The Allure of Cheap Remote Support

It's tempting. A provider on the east coast — or overseas — offers managed IT at half the price of a local Perth company. They promise 24/7 support, instant response times, and enterprise-grade tools. On paper, it looks like a no-brainer.

Then your internet goes down. Or a staff member's laptop dies before a critical presentation. Or you need someone to set up a new office. Suddenly, "remote-first" feels a lot like "remote-only."

---

## The Perth Factor

Perth is unique in Australia. We're the most isolated capital city in the world — closer to Singapore than Sydney. This creates specific challenges that eastern-states providers cannot address:

### 1. Same-Day On-Site Support

When your server crashes, you need someone physically present. A local Perth provider can have a technician at your door within hours — not days.

**Real scenario:** A Perth accounting firm's server failed at 7am during tax season. Their Melbourne-based provider couldn't get someone on-site until the next day. They lost an entire day of billable work for 15 staff — roughly $18,000 in productivity. A local provider would have had someone on-site by 9am.

---

### 2. Understanding Local Infrastructure

Perth's internet infrastructure is different from the eastern states. A local provider understands:
- Which NBN plans actually deliver advertised speeds in your suburb
- The best business-grade internet options for your area
- Latency implications for cloud services hosted in Sydney
- Local carrier redundancy options for business continuity

---

### 3. Timezone Alignment

Perth operates on AWST (UTC+8) — two to three hours behind the eastern states:
- Eastern-states providers often have reduced staffing during Perth's afternoon
- Critical issues at 4pm Perth time hit when east-coast teams are winding down
- Scheduled maintenance "after hours" in Sydney is often during Perth business hours

A Perth-based provider works your hours and schedules maintenance when YOUR office is empty.

---

### 4. Local Vendor Relationships

Need a new firewall deployed urgently? A local provider has relationships with Perth distributors and can often get hardware same-day. An interstate provider needs to ship — adding days to critical projects.

---

### 5. Face-to-Face Relationships

Technology is personal. Your IT provider has access to your most sensitive business data. You should be able to sit across a table from them and build genuine trust. Regular face-to-face meetings mean better understanding of your business, faster resolution of complex issues, and stronger accountability.

---

## The Real Cost Comparison

| Factor | Local Provider | Remote-Only Provider |
|--------|---------------|---------------------|
| Monthly fee | $150-$220/user | $80-$120/user |
| On-site response | Same-day | 2-5 business days |
| Hardware deployment | Same-day | 3-7 days (shipping) |
| After-hours emergency | Local tech available | Phone support only |
| Downtime cost per hour | Minimal | $1,000-$5,000+ |
| Annual downtime events | ~2-3 (quickly resolved) | ~5-8 (slow resolution) |
| Hidden costs (downtime) | ~$2,000/year | ~$15,000-$40,000/year |

**The "cheap" provider often costs more when you factor in downtime, lost productivity, and delayed resolutions.**

---

## What to Look for in a Perth IT Provider

1. **Physical office in Perth** — not a virtual address
2. **Local technicians** — not contractors flown in from interstate
3. **Same-day on-site SLA** — guaranteed in writing
4. **After-hours local support** — a real person in Perth answering
5. **Local references** — Perth businesses you can call and verify
6. **Community involvement** — local business networks and sponsorships

---

## Kinnex IT Group: Built for Perth

We're not a franchise. We're not a national chain with a Perth "office" that's really just a phone number. We're a Perth-based IT company built by people who've supported Perth businesses for over 20 years.

- **Local team** — our technicians live and work in Perth
- **Same-day on-site** — guaranteed for critical issues
- **One-stop-shop** — IT, security, phones, network, web — all from one local team
- **Month-to-month** — no lock-in contracts

**Ready to switch to local?** [Book a free IT assessment](/contact) — we'll review your current setup and show you what proper Perth-based support looks like.`,
  },
];
