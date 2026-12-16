/**
 * HeritageQuest Universal Search & Discovery Filter
 * Real-time instant search across historical periods, dynasties, regions,
 * monuments, architectural components, art traditions, artifacts, and topics.
 */

class SearchFilterManager {
    constructor() {
        this.searchIndex = [];
        this.inputEl = null;
        this.resultsEl = null;
        this.buildIndex();
        this.init();
    }

    buildIndex() {
        const data = window.HeritageData;
        if (!data) return;

        // 1. Index Timeline Eras & Dynasties
        (data.timeline || []).forEach(era => {
            this.searchIndex.push({
                type: "Era / Dynasty",
                title: era.title,
                subtitle: `${era.dates} • ${era.badge}`,
                infoKey: era.eraId,
                category: "history",
                keywords: `${era.title} ${era.dates} ${era.description} ${(era.keyFigures || []).join(' ')} ${(era.keyMonuments || []).join(' ')}`
            });
        });

        // 2. Index Monuments
        if (data.learningToys3D?.monumentExplorer) {
            Object.values(data.learningToys3D.monumentExplorer).forEach(mon => {
                this.searchIndex.push({
                    type: "Monument & Architecture",
                    title: mon.name,
                    subtitle: `${mon.region} • ${mon.period}`,
                    infoKey: mon.id,
                    category: "monument",
                    keywords: `${mon.name} ${mon.region} ${mon.material} ${mon.historicalSignificance} ${mon.architect || ''}`
                });
            });
        }

        // 3. Index Artifacts
        (data.artifacts3D || []).forEach(art => {
            this.searchIndex.push({
                type: "Artifact & Archaeological Find",
                title: art.name,
                subtitle: `${art.material} • ${art.period}`,
                infoKey: art.id,
                category: "artifact",
                keywords: `${art.name} ${art.material} ${art.period} ${art.region} ${art.type} ${art.significance}`
            });
        });

        // 4. Index Cultural Arts & Traditions
        const crafts = [
            { title: "Madhubani Folk Art", subtitle: "Mithila, Bihar • Geometric Ritual Wall Painting", key: "madhubani", keywords: "madhubani mithila bihar painting fish flora natural colors" },
            { title: "South Indian Temple Architecture", subtitle: "Dravidian Stone Craftsmanship & Gopurams", key: "temple", keywords: "temple dravida chola gopuram vimana mandapa shikhara" },
            { title: "Warli Tribal Art", subtitle: "Maharashtra • Ancient Geometric Mud Wall Art", key: "warli", keywords: "warli maharashtra tribal tarpa dance white rice paste geometric" },
            { title: "Kashmiri Handlooms & Crafts", subtitle: "Jammu & Kashmir • Pashmina & Papier-Mâché", key: "kashmir", keywords: "kashmir pashmina wool carpet papier mache embroidery" },
            { title: "Gond Storytelling Art", subtitle: "Central India • Tribal Dots & Forest Patterns", key: "gond", keywords: "gond madhya pradesh tribal animals nature patterns dots" },
            { title: "Northeastern Traditions & Root Bridges", subtitle: "Meghalaya & Assam • Bio-Engineering & Handlooms", key: "northeast", keywords: "northeast living root bridges assam silk textiles" }
        ];

        crafts.forEach(c => {
            this.searchIndex.push({
                type: "Art & Living Culture",
                title: c.title,
                subtitle: c.subtitle,
                infoKey: c.key,
                category: "culture",
                keywords: `${c.title} ${c.subtitle} ${c.keywords}`
            });
        });
    }

    init() {
        this.inputEl = document.getElementById('globalSearchInput');
        this.resultsEl = document.getElementById('searchResults');
        if (!this.inputEl || !this.resultsEl) return;

        this.inputEl.addEventListener('input', (e) => this.handleSearch(e.target.value.trim()));
        this.inputEl.addEventListener('focus', () => {
            if (this.inputEl.value.trim()) this.resultsEl.classList.add('show');
        });

        document.addEventListener('click', (e) => {
            if (!this.inputEl.contains(e.target) && !this.resultsEl.contains(e.target)) {
                this.resultsEl.classList.remove('show');
            }
        });
    }

    handleSearch(query) {
        if (!query || query.length < 2) {
            this.resultsEl.innerHTML = "";
            this.resultsEl.classList.remove('show');
            return;
        }

        const q = query.toLowerCase();
        const matches = this.searchIndex.filter(item => item.keywords.toLowerCase().includes(q)).slice(0, 6);

        if (matches.length === 0) {
            this.resultsEl.innerHTML = `
                <div class="search-empty">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <span>No heritage records found for "${query}". Try "Indus", "Chola", "Temple", or "Ashoka".</span>
                </div>
            `;
            this.resultsEl.classList.add('show');
            return;
        }

        this.resultsEl.innerHTML = matches.map(m => `
            <div class="search-result-item" data-key="${m.infoKey}">
                <div class="search-item-header">
                    <span class="search-item-type">${m.type}</span>
                </div>
                <div class="search-item-title">${m.title}</div>
                <div class="search-item-sub">${m.subtitle}</div>
            </div>
        `).join('');

        this.resultsEl.classList.add('show');

        // Bind clicks on items
        this.resultsEl.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const key = item.dataset.key;
                this.resultsEl.classList.remove('show');
                this.inputEl.value = "";
                if (window.heritageModalSystem) {
                    window.heritageModalSystem.open(key);
                }
            });
        });
    }
}

window.searchFilterManager = new SearchFilterManager();
document.addEventListener('DOMContentLoaded', () => {
    window.searchFilterManager.buildIndex();
    window.searchFilterManager.init();
});
