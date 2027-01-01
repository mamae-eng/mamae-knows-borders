const i130ChecklistItems = [
    "Form I-130 (Petition for Alien Relative) — signed & dated",
    "Form I-130A (Supplemental Info for Spouse Beneficiary; signature not needed if abroad)",
    "Filing fee payment ($625 online / $675 mail via Form G-1450 card or G-1650 ACH — no checks unless exempt)",
    "Proof of Petitioner's U.S. citizenship or Green Card (front & back)",
    "Official Civil Marriage Certificate (PSA or local civil registrar copy)",
    "Divorce/annulment/death decrees for any prior marriages (both petitioner & beneficiary)",
    "Beneficiary's Birth Certificate (plus certified English translation if not in English)",
    "2 passport-style photos of Petitioner (2x2 inches)",
    "2 passport-style photos of Beneficiary (2x2 inches; if inside the U.S. — check instructions if abroad)",
    "Bona fide marriage proof (joint lease, bank statements, utilities)",
    "Photos together (wedding, trips, family gatherings)",
    "Form G-1145 (E-Notification, if filing by mail)"
];

const CHECKLIST_STORAGE_KEY = 'mkb_i130_checklist';

function getChecklistState() {
    try {
        return JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

function initEmbeddedChecklist() {
    const grid = document.getElementById('embeddedChecklistGrid');
    const progressText = document.getElementById('guideProgressText');
    if (!grid) return;

    const state = getChecklistState();
    let completed = 0;

    grid.innerHTML = i130ChecklistItems.map((item, idx) => {
        const checked = !!state[idx];
        if (checked) completed++;
        return `
            <label class="flex items-start gap-3 p-3 rounded-xl border ${checked ? 'bg-indigo-50/70 border-indigo-200' : 'bg-slate-50 border-slate-200'} cursor-pointer hover:border-indigo-300 transition">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleEmbeddedChecklistItem(${idx}, this.checked)" class="mt-0.5 w-4 h-4 accent-indigo-600 rounded">
                <span class="text-xs sm:text-sm ${checked ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}">${item}</span>
            </label>
        `;
    }).join('');

    if (progressText) progressText.textContent = completed;
}

function toggleEmbeddedChecklistItem(idx, isChecked) {
    const state = getChecklistState();
    state[idx] = isChecked;
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(state));
    initEmbeddedChecklist();
}

function resetEmbeddedChecklist() {
    localStorage.removeItem(CHECKLIST_STORAGE_KEY);
    initEmbeddedChecklist();
}

document.addEventListener('DOMContentLoaded', initEmbeddedChecklist);
