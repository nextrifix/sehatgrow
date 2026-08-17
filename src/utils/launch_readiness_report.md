# SehatGrow Launch Readiness Audit Report

This report outlines all mock values, simulated flows, and placeholder elements identified in the SehatGrow codebase, along with recommended production replacements to secure launch readiness.

---

## Audit Matrix: Mock Values & Placeholders

| File Path | Placeholder Element / Simulation | Recommended Production Replacement |
| :--- | :--- | :--- |
| **[.env](file:///C:/Users/HTC/sehatgrow/.env)** | Simulated offline Supabase API credentials (`NEXT_PUBLIC_SUPABASE_URL`, etc.). | Insert live production Supabase instance credentials. |
| **[mockData.ts](file:///C:/Users/HTC/sehatgrow/src/utils/mockData.ts)** | Unsplash image placeholders for plants, categories, and products. | Upload verified product/crop photography to a public Supabase Storage bucket and link CDN domains. |
| **[mockData.ts](file:///C:/Users/HTC/sehatgrow/src/utils/mockData.ts)** | Static prices and availability limits. | Synchronize price fields and inventory stocks with active Supabase DB tables. |
| **[AuthContext.tsx](file:///C:/Users/HTC/sehatgrow/src/context/AuthContext.tsx)** | Simulated offline profiles for Customer, Seller, and Admin roles when Supabase keys are missing. | Enforce direct `supabase.auth` session checks, disabling offline fallback simulations. |
| **[checkout/page.tsx](file:///C:/Users/HTC/sehatgrow/src/app/checkout/page.tsx)** | Mock order numbers (`SG-XXXXXX`) and simulated SMS verification notices. | Connect checkout forms to Supabase `orders` inserts, and trigger automated confirmations using a local SMS gateway (e.g. SMS.com.pk). |
| **[checkout/page.tsx](file:///C:/Users/HTC/sehatgrow/src/app/checkout/page.tsx)** | Manual EasyPaisa/JazzCash/HBL account transfers instruction panel. | Integrate with merchant payment gateway APIs (e.g. Safepay, bSecure, or HBL Pay) for automated instant validation. |
| **[checkout/page.tsx](file:///C:/Users/HTC/sehatgrow/src/app/checkout/page.tsx)** | Flat shipping cost rules (Rs. 150 flat or Free above 1500). | Connect with local courier APIs (TCS, Leopards, M&P) to calculate live rates dynamically by weight and city. |
| **[dataEngine.ts](file:///C:/Users/HTC/sehatgrow/src/utils/dataEngine.ts)** | Procedurally generated variations of crops, recipes, and FAQs. | Migrate generation templates to persistent PostgreSQL relational tables, managing them through the admin dashboard. |
