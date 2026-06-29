const headerHTML = `
    <style>
        .global-header {
            background: var(--bg-card, #ffffff);
            padding: 20px 30px;
            border-radius: var(--radius, 16px);
            box-shadow: var(--shadow, 0 4px 6px -1px rgba(0, 0, 0, 0.05));
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
        }

        .header-logo {
            text-align: left;
        }

        .auth-bar {
            display: flex;
            gap: 10px;
            align-items: center;
        }

        .auth-bar button {
            padding: 10px 20px;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            transition: 0.2s;
            font-family: 'Inter', sans-serif;
        }

        .auth-bar button:hover {
            opacity: 0.9;
            transform: translateY(-1px);
        }

        /* Στυλ για τα νέα κουμπιά πλοήγησης */
        .nav-btn {
            background: #f1f5f9 !important;
            color: #0f172a !important;
            border: 1px solid #cbd5e1 !important;
        }

        .nav-btn:hover {
            background: #e2e8f0 !important;
        }

        .user-name-span {
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--text-dark, #1e293b);
            margin-right: 15px;
            border-right: 2px solid var(--border, #e2e8f0);
            padding-right: 15px;
        }

        .status-badge {
            font-size: 0.85rem;
            font-weight: 600;
            background: #f0fdf4;
            color: #16a34a;
            padding: 6px 12px;
            border-radius: 99px;
            margin-right: 10px;
        }

        /* ----------------------------------------- */
        /* RESPONSIVE DESIGN */
        /* ----------------------------------------- */
        @media (max-width: 1050px) {
            .global-header {
                flex-direction: column;
                gap: 20px;
                text-align: center;
                padding: 20px 15px;
            }

            .header-logo { text-align: center; }

            .auth-bar {
                flex-direction: column;
                width: 100%;
                gap: 12px;
            }

            .status-badge { margin-right: 0; }

            .user-name-span {
                margin-right: 0;
                padding-right: 0;
                border-right: none;
                border-bottom: 2px solid var(--border, #e2e8f0);
                padding-bottom: 12px;
                width: 100%;
                text-align: center;
            }

            .auth-bar button { width: 100%; }
        }
    </style>

    <header class="global-header">
        <div class="header-logo">
            <h1 style="margin:0; font-size: 1.6rem;">🫀 Ai Vitals <span style="color:var(--primary, #2563eb)">Ultimate</span></h1>
            <p style="margin:0; font-size: 0.85rem; color: var(--text-muted, #64748b); font-weight: 500;">Πλήρης Κλινική Εικόνα & Ιστορικότητα</p>
        </div>
        <div class="auth-bar">
            <span class="status-badge">● Live DB Linked</span>
            <span id="userNameDisplay" class="user-name-span">Φόρτωση...</span>
            
            <button onclick="window.location.href='aivitals.html'" style="background: var(--primary, #2563eb);">✨ Νέα μέτρηση Ai</button>
            
            <button class="nav-btn" onclick="window.location.href='dashboard.html'">Κεντρική</button>
            <button class="nav-btn" onclick="window.location.href='measurements.html'">Μετρήσεις</button>
            <button class="nav-btn" onclick="window.location.href='#'">Εξετάσεις</button>
            <button class="nav-btn" onclick="window.location.href='#'">Νοσηλείες</button>

            <button onclick="logout()" style="background: var(--danger, #ef4444); padding: 10px 15px;">Έξοδος</button>
        </div>
    </header>
`;

document.addEventListener("DOMContentLoaded", () => {
    const placeholder = document.getElementById("header-placeholder");
    if (placeholder) {
        placeholder.innerHTML = headerHTML;
    }
});