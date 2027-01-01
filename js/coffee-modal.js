(function () {
    const COFFEE_LINK = "https://www.buymeacoffee.com/mamaeknowsborders"; // 
    const GCASH_QR_IMG = "images/mamae-qr.jpeg"; //

    const modalHTML = `
    <div id="sharedCoffeeModal" class="fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm opacity-0 transition-opacity duration-200" onclick="if(event.target===this) closeCoffeeModal()">
        <div id="sharedCoffeeCard" class="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-white/40 bg-white/95 backdrop-blur-md transform scale-95 transition-transform duration-200">
            
            <!-- Header (Navy + Amber Passport Accent) -->
            <div class="relative bg-gradient-to-br from-[#0f3564] via-[#1b77a8] to-[#0f3564] px-6 py-5 text-white border-b-4 border-amber-400">
                <button onclick="closeCoffeeModal()" aria-label="Close" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <div class="flex items-center gap-3.5 pr-8">
                    <img src="images/kape.png" alt="Mamae Knows Borders Coffee Logo" class="w-12 h-12 object-contain flex-shrink-0 drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]">
                    <div>
                        <span class="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-300 mb-0.5">
                            <i class="fa-solid fa-mug-hot mr-1"></i> Support Independent Guides
                        </span>
                        <h3 class="text-xl font-extrabold leading-tight">Treat Mamae to a Coffee</h3>
                    </div>
                </div>
            </div>

            <!-- Body -->
            <div class="p-5 sm:p-6 space-y-4">
                <p class="text-xs sm:text-sm text-slate-600 text-center leading-relaxed">
                    Thank you for supporting <strong>Mamae Knows Borders</strong>! Every cup keeps these guides free and updated.
                </p>

                <!-- Segmented Switcher (Global vs PH) -->
                <div class="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200">
                    <button id="tabCoffeeGlobal" onclick="switchCoffeeTab('global')" class="py-2 px-3 rounded-xl text-xs font-bold transition bg-[#0f3564] text-white shadow-sm">
                        <i class="fa-solid fa-globe mr-1"></i> Global / US
                    </button>
                    <button id="tabCoffeePH" onclick="switchCoffeeTab('ph')" class="py-2 px-3 rounded-xl text-xs font-bold transition text-slate-600 hover:text-slate-900">
                        <i class="fa-solid fa-mobile-screen-button mr-1"></i> GCash (PH)
                    </button>
                </div>

                <!-- Tab 1: Global / US -->
                <div id="panelCoffeeGlobal" class="space-y-3">
                    <div class="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 text-center space-y-3">
                        <p class="text-xs text-amber-900 font-medium">Send a quick, secure tip via card, Apple Pay, or PayPal—no account required.</p>
                        <a href="${COFFEE_LINK}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold py-3 px-5 rounded-xl shadow-sm transition text-sm">
                            <img src="images/kape.png" alt="" class="w-4 h-4 object-contain">
                            Open Buy Me a Coffee
                            <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                        </a>
                    </div>
                </div>

                <!-- Tab 2: Philippines GCash -->
                <div id="panelCoffeePH" class="hidden space-y-3">
                    <div class="bg-sky-50/90 border border-sky-200 rounded-2xl p-4 text-center space-y-2.5">
                        <p class="text-xs font-bold text-[#0f3564]">Scan or save QR code in your GCash app</p>
                        <div class="bg-white p-2.5 rounded-2xl inline-block shadow-sm border border-slate-200">
                            <img src="${GCASH_QR_IMG}" alt="GCash QR Code" class="w-44 h-44 object-contain mx-auto rounded-lg">
                        </div>
                        <p class="text-[11px] text-slate-500">100% Anonymous & Secure • InstaPay Supported</p>
                    </div>
                </div>

                <p class="text-[11px] text-center text-slate-400 pt-1">
                    No pressure at all—sharing a guide with friends helps just as much!
                </p>
            </div>
        </div>
    </div>`;

    document.addEventListener("DOMContentLoaded", () => {
        if (!document.getElementById("sharedCoffeeModal")) {
            document.body.insertAdjacentHTML("beforeend", modalHTML);
        }
    });

    window.openCoffeeModal = function () {
        const modal = document.getElementById("sharedCoffeeModal");
        const card = document.getElementById("sharedCoffeeCard");
        if (!modal) return;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        requestAnimationFrame(() => {
            modal.classList.remove("opacity-0");
            card.classList.remove("scale-95");
            card.classList.add("scale-100");
        });
    };

    window.closeCoffeeModal = function () {
        const modal = document.getElementById("sharedCoffeeModal");
        const card = document.getElementById("sharedCoffeeCard");
        if (!modal) return;
        modal.classList.add("opacity-0");
        card.classList.remove("scale-100");
        card.classList.add("scale-95");
        setTimeout(() => {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }, 200);
    };

    window.switchCoffeeTab = function (tab) {
        const isGlobal = tab === "global";
        document.getElementById("panelCoffeeGlobal").classList.toggle("hidden", !isGlobal);
        document.getElementById("panelCoffeePH").classList.toggle("hidden", isGlobal);

        const activeCls = ["bg-[#0f3564]", "text-white", "shadow-sm"];
        const idleCls = ["text-slate-600", "hover:text-slate-900"];

        const gBtn = document.getElementById("tabCoffeeGlobal");
        const pBtn = document.getElementById("tabCoffeePH");
        gBtn.classList.remove(...(isGlobal ? idleCls : activeCls));
        gBtn.classList.add(...(isGlobal ? activeCls : idleCls));
        pBtn.classList.remove(...(isGlobal ? activeCls : idleCls));
        pBtn.classList.add(...(isGlobal ? idleCls : activeCls));
    };

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") window.closeCoffeeModal();
    });
})();
