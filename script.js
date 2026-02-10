function toggleCommands() {
    const box = document.getElementById("commandsBox");
    box.classList.toggle("show");
}

const logo = document.querySelector(".logo-img");

logo.addEventListener("click", (e) => {
    const emojis = ["✨"];
    const amount = 8;

    const rect = logo.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < amount; i++) {
        const particle = document.createElement("span");
        particle.className = "click-particle";
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        const x = (Math.random() - 0.5) * 180;
        const y = (Math.random() - 0.5) * 180;

        particle.style.left = centerX + "px";
        particle.style.top = centerY + "px";
        particle.style.setProperty("--x", `${x}px`);
        particle.style.setProperty("--y", `${y}px`);

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 700);
    }
});
