**yourstore.ng – Admin Dashboard PRD**

**Not** a vendor-facing tool.

**Internal operational control layer** for platform ops, support, and growth.

**Product Name:** yourstore.ng Admin Dashboard  
**Version:** Stage 2 – Post-MVP Admin Tools  
**Product Type:** Secure SaaS Web Application (Multi-Tenant Backend)  
**Target Users:** Platform Owner (Superadmin), Customer Support, Finance, Operations, and Analytics teams

**Date:** February 2026

---

### **1\. PROBLEM STATEMENT**

**Current Situation (Post-Stage 1 MVP)**

With the vendor-facing app live, the platform will scale to 100s–1,000s of Nigerian micro-vendors (Instagram/WhatsApp sellers, market traders, home businesses).

Internal team challenges:

* No centralized visibility into platform health (signups, churn, revenue).  
* Support issues require manual coordination (e.g., "Can you check my store?").  
* Financial tracking is fragmented (Paystack/Flutterwave dashboards \+ manual exports).  
* Growth decisions lack data (e.g., "Which vendors are high-value?").  
* Security/compliance risks in a multi-tenant setup (data isolation critical).  
* No tools for ops scaling (e.g., bulk actions, audits).

**Admin Pain Points**

1. **Vendor Support Chaos**: Hard to debug without "seeing" their store/orders.  
2. **Financial Blind Spots**: Manual reconciliation of subscriptions, no aggregated insights.  
3. **Platform Health Monitoring**: Unknown traffic, errors, performance bottlenecks.  
4. **Role Fragmentation**: Single login doesn't support team workflows (e.g., support vs. finance).  
5. **Scalability Gaps**: As users grow, manual processes (e.g., refunds, bans) become unsustainable.  
6. **Data-Driven Growth**: No easy way to spot trends, export reports, or run campaigns.

**Business Impact (for the Platform)**

* Slower issue resolution → higher vendor churn.  
* Revenue leakage from unmonitored subscriptions/payments.  
* Inability to scale ops team efficiently.  
* Missed opportunities for retention/upsell.  
* Regulatory risks (NDPR compliance).

This is **not** a "vendor dashboard problem."

It is a **platform governance and intelligence problem**.

---

### **2\. PROPOSED SOLUTION**

**Overview**

The yourstore.ng Admin Dashboard is a secure, role-based web interface for internal teams to manage, monitor, and optimize the entire platform.

It enables:

* **Impersonation** for seamless vendor support.  
* **RBAC** for multi-role access (Superadmin, Support, Finance, etc.).  
* **Real-time dashboards** for platform metrics, finances, and performance.  
* **Bulk tools** for operations (e.g., vendor actions, reports).  
* **Audit & security** layers for compliance.

**Core Philosophy:**

Empower internal teams with visibility, control, and efficiency—while maintaining strict tenant isolation.

**Target Use Cases (Stage 2 Focus)**

* Daily ops: Support ticket handling, vendor onboarding audits.  
* Weekly: Financial reviews, churn analysis.  
* Monthly: Growth reporting, feature decisions.

**Alignment with Roadmap**

* Stage 1: Vendor MVP (done).  
* **Stage 2: This Admin Dashboard** (focus: internal scalability).  
* Stage 3: User-facing enhancements (later).  
* Long-term: Marketplace (elastic search, Bumpa/Jumia/Shopify-inspired features).

---

### **3\. USER STORIES**

**Superadmin (Platform Owner)**

* As Superadmin, I want to view aggregated platform metrics (MRR, active vendors, orders) so I can track business health.  
* As Superadmin, I want detailed financial reports (revenue by gateway, churn by cohort) for strategic decisions.  
* As Superadmin, I want to manage pricing plans and subscription tiers.  
* As Superadmin, I want full audit logs to monitor all actions.

**Support/Admin Roles**

* As Support, I want to search/list vendors and impersonate any account to resolve issues directly.  
* As Support, I want to view vendor-specific data (store, products, orders) without full edit access.  
* As Support, I want to bulk-suspend problematic vendors or flag for review.

**Finance/Analytics Roles**

* As Finance, I want exportable reports on subscriptions, payments, and payouts.  
* As Analyst, I want traffic/performance dashboards (page views, errors, conversion funnels).

**All Roles**

* As any admin, I want role-based access so I only see what I need.  
* As any admin, I want to manage email/SMS templates for vendor comms.

---

### **4\. SUCCESS METRICS (Stage 2\)**

**Primary Metrics**

* 90% of support tickets resolved via impersonation (target: \<24h average).  
* Platform MRR visibility: 100% accurate monthly reports.  
* Admin adoption: ≥80% of team using dashboard weekly.  
* Churn insight: Identify ≥20% of at-risk vendors proactively.

**Secondary Metrics**

* Average time to impersonate/resolve: ≤5 minutes.  
* Error rate in admin actions: \<1%.  
* Data export usage: 50+ reports/month.  
* Team satisfaction (NPS ≥70).

---

### **5\. REQUIREMENTS (MoSCoW – Stage 2\)**

**MUST HAVE**

**A. Core Dashboard & Navigation**

* Overview homepage: Key KPIs (total vendors, active stores, MRR, total orders, churn rate, top-performing verticals).  
* Sidebar navigation: Vendors, Orders, Finances, Analytics, Users/Roles, Settings, Logs.

**B. Vendor & User Management (Multi-Tenant)**

* Vendor list: Search/filter (by name, email, location, status: Active/Suspended/Trial; sign-up date).  
* Vendor profile view: Store details, products summary, order history, subscription status.  
* **Impersonation**: One-click "Login as Vendor" (full session switch; audit-tracked; auto-logout after inactivity).  
* CRUD actions: Edit vendor details, suspend/unsuspend, delete (with confirmation).  
* Bulk actions: Export vendors, mass-email, status changes.

**C. Role-Based Access Control (RBAC)**

* Pre-defined roles:

| Role | Permissions |
| ----- | ----- |
| Superadmin | Full access (all features) |
| Support | Vendors (view/impersonate), Orders, Logs |
| Finance | Finances, Reports, Subscriptions |
| Operations | Analytics, Settings (limited) |

* Role assignment: Add/remove users to roles.  
* Permissions matrix: Granular (e.g., "view\_finances", "impersonate\_vendors").

**D. Financial & Billing Management**

* Subscription dashboard: MRR/ARR, churn by month, payment success rate (Paystack/Flutterwave).  
* Per-vendor billing: View invoices, status, upgrade/downgrade.  
* Transaction logs: Aggregated payments, refunds (manual trigger if needed).  
* Export: CSV/PDF for finance (revenue, taxes).

**E. Platform Analytics & Monitoring**

* Real-time metrics: Daily signups, orders, revenue.  
* Traffic monitoring: Page views, sources (Instagram referrals?), bounce rates.  
* Performance: Uptime, error rates, slow queries (integrated with hosting tools).  
* Vendor insights: Top stores by revenue/orders, repeat order rate.

**F. Security & Compliance**

* Activity audit logs: All admin actions (who did what, when).  
* Session management: Force logout, IP restrictions.  
* Data isolation: Strict multi-tenant enforcement (no cross-vendor leaks).  
* NDPR compliance: Consent logs, data export/delete tools.

**SHOULD HAVE**

* **Global Order Monitoring**: Aggregated orders (for disputes/fraud patterns; filter by vendor).  
* **Marketing Tools**: Vendor email/SMS campaigns (templates, segmentation).  
* **Feature Flags**: Toggle features per-vendor or globally (for testing).  
* **Integration Health**: Monitor Paystack/Flutterwave webhooks, uptime.  
* **Advanced Reports**: Custom filters, charts (e.g., cohort analysis).

**COULD HAVE**

* AI-powered insights (e.g., "Vendors at risk of churn").  
* Mobile-responsive admin (for on-the-go support).  
* API for internal tools (e.g., Slack notifications).  
* Backup/restore for critical data.

**WON’T HAVE (Stage 2\)**

* Vendor marketplace features (Stage 3).  
* Public-facing admin (internal only).  
* Advanced BI (e.g., Looker integration—use built-in first).  
* Mobile app for admins.

---

### **6\. TECHNICAL & DESIGN REQUIREMENTS**

**Technical Stack & Architecture (Building on Stage 1\)**

* **Frontend**: React / Next.js (shared with vendor app; admin routes protected).  
* **Backend**: Node.js (Express) or Django; extend existing APIs with admin endpoints.  
* **Database**: PostgreSQL (multi-tenant via tenant\_id; row-level security).  
* **Authentication**: JWT \+ role claims; separate admin login (or unified with role check).  
* **Impersonation**: Secure token swap (vendor session in admin context).  
* **Hosting**: Same as Stage 1 (AWS/DigitalOcean); add monitoring (e.g., Sentry, Datadog).  
* **Payments**: Extend Paystack/Flutterwave webhooks for admin views.  
* **Analytics**: Built-in (or integrate PostHog/Mixpanel for events).  
* **Security**: HTTPS, rate limiting, audit middleware, encryption at rest.

**Design Principles**

* Mobile-first (support on phones).  
* Clean, data-heavy interface (tables, charts via Recharts/Chart.js).  
* Minimal cognitive load: Dark/light mode, search everywhere.  
* Professional tone: Efficient, trustworthy.

**Basic Admin Flows**

**Superadmin Flow**

1. Login → Overview dashboard.  
2. Drill into Finances → Export report.  
3. Go to Vendors → Impersonate high-value one.

**Support Flow**

1. Search vendor by WhatsApp issue.  
2. View profile → Impersonate → Fix in "their" store.  
3. Log resolution → Back to admin.

---

### **7\. IMPLEMENTATION**

**Dependencies**

* RBAC library (e.g., Casl or custom).  
* Monitoring tools (Sentry for errors, Google Analytics for traffic).  
* Email/SMS provider (e.g., SendGrid/Twilio integration).  
* Legal: Update Terms for admin access.

**Timeline (Lean Stage 2 – 6–8 Weeks)**

| Week | Activity |
| ----- | ----- |
| 1–2 | Finalize PRD, wireframes, RBAC schema, extend DB |
| 3–5 | Core dev: Dashboard, Vendor mgmt, Impersonation, Finances |
| 6 | RBAC implementation, Analytics, QA |
| 7 | Internal beta (team testing) |
| 8 | Launch \+ training |

**Resources Needed**

* 1 Product Owner (oversight).  
* 1–2 Full-stack engineers (leverage Stage 1 team).  
* 1 Designer (admin UI).  
* 1 QA (focus on security tests).  
* Ops/Support team for feedback.

---

### **8\. RISKS AND MITIGATIONS**

| Risk | Impact | Mitigation |
| ----- | ----- | ----- |
| Security breach (impersonation) | High | Audit all sessions, 2FA for admins, time-bound impersonation. |
| Data overload (as vendors grow) | Medium | Pagination, caching, query optimization. |
| Low admin adoption | Medium | Intuitive UX, training sessions, quick wins (e.g., impersonation). |
| Compliance issues (NDPR) | High | Built-in tools, legal review pre-launch. |
| Feature creep into Stage 3 | Medium | Strict MoSCoW; tie to ops needs. |
| Integration failures | High | Redundant testing for payments/webhooks. |

---

**Final Strategic Frame**

This Admin Dashboard is the **invisible backbone** of yourstore.ng.

It turns chaos into control.  
Support becomes proactive.  
Finances become predictable.

Growth becomes measurable.

Built lean in Stage 2, it sets the stage for empire-scale ops.

**Next (Post-Stage 2):** Vendor enhancements \+ marketplace foundations.

This is the ops foundation stone.

