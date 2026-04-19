document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Theme Shifting Logic ---
    function updateTheme() {
        const currentHour = new Date().getHours(); // Local time hour (0-23)
        // 6am to 5:59pm (6 to 17) -> Light Mode
        // 6pm to 5:59am (18 to 5) -> Dark Mode
        
        if (currentHour >= 6 && currentHour < 18) {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
        }
    }

    // Initialize theme
    updateTheme();
    // Check every minute if theme needs to change
    setInterval(updateTheme, 60000);


    // --- 2. Analogue Clocks Logic ---
    const localHourHand = document.getElementById('local-hour');
    const localMinHand = document.getElementById('local-min');
    const localSecHand = document.getElementById('local-sec');
    const localDigital = document.getElementById('local-digital');

    const nepalHourHand = document.getElementById('nepal-hour');
    const nepalMinHand = document.getElementById('nepal-min');
    const nepalSecHand = document.getElementById('nepal-sec');
    const nepalDigital = document.getElementById('nepal-digital');

    function formatDigital(date) {
        return date.toLocaleTimeString('en-US', { hour12: true });
    }

    function setClock(date, hourHand, minHand, secHand, digitalEl) {
        const seconds = date.getSeconds();
        const secondsDegrees = ((seconds / 60) * 360) + 90;
        secHand.style.transform = `rotate(${secondsDegrees}deg)`;

        const mins = date.getMinutes();
        const minsDegrees = ((mins / 60) * 360) + ((seconds/60)*6) + 90;
        minHand.style.transform = `rotate(${minsDegrees}deg)`;

        const hour = date.getHours();
        const hourDegrees = ((hour / 12) * 360) + ((mins/60)*30) + 90;
        hourHand.style.transform = `rotate(${hourDegrees}deg)`;

        // Prevent CSS transition glitch when going from 359deg to 90deg (0 sec)
        if (seconds === 0) {
            secHand.style.transition = 'none';
        } else {
            secHand.style.transition = 'all 0.05s cubic-bezier(0.1, 2.7, 0.58, 1)';
        }

        digitalEl.textContent = formatDigital(date);
    }

    function updateClocks() {
        const now = new Date();
        
        // Update Local Clock
        setClock(now, localHourHand, localMinHand, localSecHand, localDigital);

        // Update Nepal Clock (UTC +5:45)
        // Get UTC time in ms
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        // Nepal offset is 5 hours and 45 minutes = 5.75 hours
        const nepalOffset = 5.75;
        const nepalTime = new Date(utc + (3600000 * nepalOffset));
        
        setClock(nepalTime, nepalHourHand, nepalMinHand, nepalSecHand, nepalDigital);
    }

    setInterval(updateClocks, 1000);
    updateClocks(); // initial call

    // Set current year in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});