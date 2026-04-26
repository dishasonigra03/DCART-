# Dkart: Premium B2B Medical Equipment Marketplace

Dkart is a high-end B2B platform designed to bridge the gap between medical equipment suppliers and healthcare providers. Built with a focus on trust, transparency, and a premium user experience, Dkart enables verified sellers to list medical machinery while allowing buyers to discover, negotiate, and raise service requests in a secure environment.

---

## 🚀 Key Features

### 👤 Role-Based Experience
*   **Sellers**: Post equipment listings with multiple photos, manage inventory, track analytics, and handle KYC verification.
*   **Buyers**: Browse a verified marketplace, request quotations, raise service requests for equipment maintenance, and manage negotiations.
*   **Admins**: Oversee the entire ecosystem with real-time analytics, verify seller KYC documents, and monitor platform health.

### 🛡️ Trust & Security
*   **KYC Gating**: Sellers are strictly blocked from listing products until their identity and business documents are approved by an Admin.
*   **Verified Badges**: Listings from approved suppliers carry a "Verified" trust badge.
*   **Secure Negotiations**: Integrated chat system for direct communication between buyers and sellers.

### 📦 Marketplace Intelligence
*   **Multi-Photo Listings**: High-resolution image galleries for detailed equipment inspection.
*   **Service Request System**: A dedicated portal for buyers to log maintenance or repair issues for their medical assets.
*   **Smart Search**: Filter by category, condition (New/Refurbished), and location.

---

## 🛠️ Technology Stack

*   **Frontend**: React (Vite)
*   **Styling**: Vanilla CSS (Emerald Green & White Premium Design System)
*   **Database & Auth**: [Supabase](https://supabase.com/)
*   **State Management**: Zustand
*   **Icons**: Lucide React
*   **Charts**: Recharts (Admin Dashboard)

---

## 📂 Project Structure

```text
d:/Dkart/
├── src/
│   ├── components/      # Reusable UI components (Header, ReviewSection, etc.)
│   ├── layouts/         # Role-based layouts (DashboardLayout)
│   ├── lib/             # Supabase client configuration
│   ├── pages/           # Feature-specific pages (Search, KYC, PostListing)
│   ├── routes/          # Centralized routing logic
│   └── store/           # Global state (Auth, Profiles)
├── database/            # SQL schema and RLS policies
└── public/              # Static assets
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)
- Supabase Account

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd Dkart
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    Create a `.env.local` file in the root directory:
    ```env
    VITE_SUPABASE_URL=your_supabase_url
    VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Database Initialization**:
    Run the contents of `database/schema.sql` in your Supabase SQL Editor to set up tables and Row Level Security (RLS) policies.

5.  **Run Development Server**:
    ```bash
    npm run dev
    ```

---

## 🎨 Design Philosophy

Dkart follows an **Emerald-White Elite** aesthetic.
- **Palette**: Deep Emerald (#059669) for primary actions, clean White for focus, and Slate for secondary information.
- **Glassmorphism**: Subtle blurs and semi-transparent backgrounds used for dashboards and overlays.
- **Typography**: Focused on readability and hierarchy using modern sans-serif fonts.

---

## 📄 License

Proprietary B2B Platform Template. All rights reserved.
