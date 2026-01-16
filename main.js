import { getUser, getRepos } from "./api/github.js";
import { buildDeveloperDNA } from "./logic/analyze.js";
import { renderProfile } from "./ui/renderProfile.js";
import { renderDNA } from "./ui/renderDNA.js";
import { renderLanguageChart } from "./ui/renderChart.js";

const input = document.getElementById("usernameInput");
const button = document.getElementById("searchBtn");
const stateMessage = document.getElementById("stateMessage");
const resultSection = document.getElementById("result");
const skeleton = document.getElementById("skeleton");

skeleton.style.display = "none";
resultSection.style.display = "none";

button.addEventListener("click", handleSearch);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});

function setState(message, showResult = false, showSkeleton = false) {
  stateMessage.textContent = message;
  stateMessage.style.display = message ? "block" : "none";

  resultSection.style.display = showResult ? "grid" : "none";
  skeleton.style.display = showSkeleton ? "grid" : "none";
}

async function handleSearch() {
  const username = input.value.trim();

  if (!username) {
    setState("Enter a GitHub username to explore their developer snapshot.");
    return;
  }

  setState("Analyzing GitHub profile…", false, true);

  try {
    const user = await getUser(username);
    const repos = await getRepos(username);
    const dna = buildDeveloperDNA(user, repos);

    renderProfile(user);
    renderDNA(dna);
    renderLanguageChart(dna.languageMap);

    setState("", true, false);
  } catch (err) {
    console.error(err);
    setState("User not found or unable to fetch profile.", false, false);
  }
}

setState(
  "Enter a GitHub username to explore their developer snapshot.",
  false,
  false
);
