export function renderDNA(dna) {
  const card = document.getElementById("dnaCard");

  const activityText = dna.recentlyActive
    ? "Publicly active in the last 30 days"
    : "No public activity in the last 30 days";

  const ageText = `${dna.accountAge.years} years, ${dna.accountAge.months} months`;

  card.innerHTML = `
    <h3>🧬 Developer DNA</h3>

    <div class="dna-grid">
      <div class="dna-item">
        <span class="dna-label">Account Age</span>
        <strong>${ageText}</strong>
      </div>

      <div class="dna-item">
        <span class="dna-label">Primary Language</span>
        <strong>${dna.primaryLanguage}</strong>
      </div>

      <div class="dna-item">
        <span class="dna-label">Public Repositories</span>
        <strong>${dna.publicRepos}</strong>
      </div>

      <div class="dna-item">
        <span class="dna-label">Activity Status</span>
        <strong>${activityText}</strong>
      </div>
    </div>
  `;
}
