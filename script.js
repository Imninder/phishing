function startScan() {
    const url = document.getElementById("urlInput").value.trim();
    const loader = document.getElementById("loadingDots");
    const resultBox = document.getElementById("result-box");

    if (url === "") {
        resultBox.style.display = "block";
        resultBox.className = "unknown";
        resultBox.innerHTML = "⚠️ Please enter a URL!";
        return;
    }

    loader.style.display = "block";
    resultBox.style.display = "none";

    // Fake delay to show loading animation
    setTimeout(() => {
        loader.style.display = "none";
        resultBox.style.display = "block";

        // Example output (you can connect backend later)
        const safe = Math.random() > 0.5;

        if (safe) {
            resultBox.className = "safe";
            resultBox.innerHTML = "✅ SAFE URL";
        } else {
            resultBox.className = "phishing";
            resultBox.innerHTML = "❌ PHISHING URL";
        }
    }, 2000);
}
