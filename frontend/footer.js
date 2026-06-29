const footerHTML = `
    <style>
        /* Διορθώνουμε το πρόβλημα του Scrollbar */
        body {
            margin: 0 !important;
            box-sizing: border-box !important; /* Ενσωματώνει το padding στο συνολικό ύψος! */
            position: relative !important;
            padding-bottom: 120px !important; 
            min-height: 100vh !important;
        }
        
        .global-footer {
            position: absolute; 
            bottom: 0;
            left: 0;
            width: 100%;
            height: 100px;
            background-color: transparent; 
            color: #64748b;
            text-align: center;
            padding: 20px 0;
            font-size: 0.9rem;
            font-family: 'Inter', sans-serif;
            border-top: 1px solid #e2e8f0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            box-sizing: border-box;
        }
        
        .global-footer .footer-links {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 24px;
            flex-wrap: wrap;
            margin-bottom: 10px;
        }
        
        .global-footer a {
            color: #2563eb;
            text-decoration: none;
            font-weight: 600;
            transition: 0.2s ease;
        }
        
        .global-footer a:hover {
            color: #1d4ed8;
            text-decoration: underline;
        }

        .global-footer .copyright {
            font-size: 0.8rem;
            color: #94a3b8;
            font-weight: 500;
        }
    </style>
    
    <footer class="global-footer">
        <div class="footer-links">
            <a href="#">About Us</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Contact</a>
        </div>
        <div class="copyright">
            &copy; ${new Date().getFullYear()} Ai Vitals. All rights reserved.
        </div>
    </footer>
`;

document.addEventListener("DOMContentLoaded", () => {
    document.body.insertAdjacentHTML('beforeend', footerHTML);
});