/**
 * HeritageQuest Interactive Indian History Timeline Manager
 * Features 11 civilizational eras with milestone cards, key figures, monuments, and 3D triggers
 */

class TimelineManager {
    constructor() {
        this.timelineData = [];
        this.currentEraIndex = 1; // Default to Indus Valley
        this.container = null;
    }

    init() {
        if (window.HeritageData && window.HeritageData.timeline) {
            this.timelineData = window.HeritageData.timeline;
        }

        this.container = document.getElementById('timelineContainer');
        if (!this.container) return;

        this.renderTimeline();
    }

    renderTimeline() {
        if (!this.container || this.timelineData.length === 0) return;

        const current = this.timelineData[this.currentEraIndex];

        this.container.innerHTML = `
            <!-- Era Navigation Track -->
            <div class="timeline-track-wrap">
                <div class="timeline-track" id="timelineTrack">
                    ${this.timelineData.map((era, idx) => `
                        <button class="timeline-node ${idx === this.currentEraIndex ? 'active' : ''}" data-index="${idx}">
                            <span class="node-dot"></span>
                            <span class="node-title">${era.title}</span>
                            <small class="node-dates">${era.dates}</small>
                        </button>
                    `).join('')}
                </div>
            </div>

            <!-- Active Era Showcase Card -->
            <div class="timeline-showcase-card">
                <div class="showcase-header">
                    <div class="showcase-meta">
                        <span class="badge-pill">${current.badge}</span>
                        <h3>${current.title}</h3>
                        <div class="showcase-dates"><i class="fa-solid fa-clock"></i> ${current.dates}</div>
                    </div>
                    <div class="showcase-actions">
                        <button class="primary-btn small-btn" id="timeline3DBtn" data-era="${current.eraId}">
                            <i class="fa-solid fa-cube"></i> Explore Era in 3D
                        </button>
                    </div>
                </div>

                <p class="showcase-desc">${current.description}</p>

                <div class="showcase-grid">
                    <div class="showcase-col">
                        <h4><i class="fa-solid fa-crown"></i> Key Figures</h4>
                        <div class="pill-tags">
                            ${current.keyFigures.map(f => `<span class="tag-pill">${f}</span>`).join('')}
                        </div>
                    </div>

                    <div class="showcase-col">
                        <h4><i class="fa-solid fa-landmark"></i> Iconic Monuments</h4>
                        <div class="pill-tags">
                            ${current.keyMonuments.map(m => `<span class="tag-pill clickable-tag" data-explain="${current.eraId}">${m}</span>`).join('')}
                        </div>
                    </div>

                    <div class="showcase-col">
                        <h4><i class="fa-solid fa-gem"></i> Key Artifacts</h4>
                        <div class="pill-tags">
                            ${current.keyArtifacts.map(a => `<span class="tag-pill clickable-tag" data-explain="${current.eraId}">${a}</span>`).join('')}
                        </div>
                    </div>
                </div>

                <!-- Historical Milestones Accordion -->
                <div class="showcase-milestones">
                    <h4><i class="fa-solid fa-timeline"></i> Crucial Civilizational Milestones</h4>
                    <div class="milestones-list">
                        ${current.milestones.map(m => `
                            <div class="milestone-item">
                                <i class="fa-solid fa-check-circle"></i>
                                <span>${m}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
    }

    bindEvents() {
        const nodes = this.container.querySelectorAll('.timeline-node');
        nodes.forEach(node => {
            node.addEventListener('click', () => {
                this.currentEraIndex = parseInt(node.dataset.index, 10);
                this.renderTimeline();

                // Award XP for chronological exploration
                if (window.progressManager) {
                    window.progressManager.addXP(10, `timeline_${this.timelineData[this.currentEraIndex].eraId}`);
                }
            });
        });

        const threeDBtn = document.getElementById('timeline3DBtn');
        if (threeDBtn) {
            threeDBtn.addEventListener('click', () => {
                const era = threeDBtn.dataset.era;
                let gameMode = 'city';
                if (era === 'medieval' || era === 'chola') gameMode = 'temple';
                else if (era === 'sultanate') gameMode = 'qutubMinar';
                else if (era === 'mughal') gameMode = 'tajMahal';
                else if (era === 'maurya') gameMode = 'sanchiStupa';
                else if (era === 'indus') gameMode = 'city';

                if (window.heritageGamesEngine) {
                    window.heritageGamesEngine.start3DGame(gameMode);
                }
            });
        }
    }
}

window.timelineManager = new TimelineManager();
document.addEventListener('DOMContentLoaded', () => {
    window.timelineManager.init();
});
