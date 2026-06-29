const teams = [
  { rank: 1, name: "Argentina", flag: "🇦🇷", points: 1907.40 },
  { rank: 2, name: "France", flag: "🇫🇷", points: 1906.84 },
  { rank: 3, name: "Spain (España)", flag: "🇪🇸", points: 1879.58 },
  { rank: 4, name: "England", flag: "🏴", points: 1840.46 },
  { rank: 5, name: "Brazil (Brasil)", flag: "🇧🇷", points: 1804.92 },
  { rank: 6, name: "Morocco (المغرب)", flag: "🇲🇦", points: 1776.40 },
  { rank: 7, name: "Netherlands (Nederland)", flag: "🇳🇱", points: 1775.50 },
  { rank: 8, name: "Portugal", flag: "🇵🇹", points: 1764.86 },
  { rank: 9, name: "México", flag: "🇲🇽", points: 1736.01 },
  { rank: 10, name: "Belgium (Belgique/België/Belgien)", flag: "🇧🇪", points: 1735.41 },
  { rank: 11, name: "Colombia", flag: "🇨🇴", points: 1729.30 },
  { rank: 12, name: "Germany (Deutschland)", flag: "🇩🇪", points: 1726.22 },
  { rank: 13, name: "Croatia (Hrvatska)", flag: "🇭🇷", points: 1723.05 },
  { rank: 14, name: "United States of America", flag: "🇺🇸", points: 1677.17 },
  { rank: 15, name: "Switzerland (Schweiz/Suisse/Svizzera/Svizra)", flag: "🇨🇭", points: 1676.00 },
  { rank: 16, name: "Japan (日本)", flag: "🇯🇵", points: 1673.68 },
  { rank: 17, name: "Senegal (Sénégal)", flag: "🇸🇳", points: 1653.43 },
  { rank: 18, name: "Austria (Österreich)", flag: "🇦🇹", points: 1598.82 },
  { rank: 19, name: "Norway (Norge)", flag: "🇳🇴", points: 1594.04 },
  { rank: 20, name: "Ecuador", flag: "🇪🇨", points: 1592.59 },
  { rank: 21, name: "Egypt (مِصر)", flag: "🇪🇬", points: 1584.71 },
  { rank: 22, name: "Australia", flag: "🇦🇺", points: 1581.35 },
  { rank: 23, name: "Algeria (الجزائر)", flag: "🇩🇿", points: 1576.80 },
  { rank: 24, name: "Canada", flag: "🇨🇦", points: 1571.34 },
  { rank: 25, name: "Ivory Coast (Côte d'Ivoire)", flag: "🇨🇮", points: 1565.47 },
  { rank: 26, name: "Sweden (Sverige)", flag: "🇸🇪", points: 1525.58 },
  { rank: 27, name: "Paraguay (Paraguái)", flag: "🇵🇾", points: 1520.59 },
  { rank: 28, name: "Democratic Republic of the Congo (République Démocratique du Congo)", flag: "🇨🇩", points: 1495.48 },
  { rank: 29, name: "South Africa", flag: "🇿🇦", points: 1451.24 },
  { rank: 30, name: "Bosnia and Herzegovina (Bosna i Hercegovina)", flag: "🇧🇦", points: 1408.93 },
  { rank: 31, name: "Cape Verde (Cabo Verde)", flag: "🇨🇻", points: 1402.97 },
  { rank: 32, name: "Ghana", flag: "🇬🇭", points: 1387.00 }
];

const roundOf32 = [
  ["Germany (Deutschland)", "Scotland"],
  ["France", "Türkiye"],
  ["Republic of Korea", "Canada"],
  ["Netherlands (Nederland)", "Morocco (المغرب)"],
  ["Colombia", "Croatia (Hrvatska)"],
  ["Spain (España)", "Austria (Österreich)"],
  ["United States of America", "Qatar"],
  ["Belgium (Belgique/België/Belgien)", "Czechia"],
  ["Brazil (Brasil)", "Japan (日本)"],
  ["Ecuador", "Senegal (Sénégal)"],
  ["México", "Ivory Coast (Côte d'Ivoire)"],
  ["England", "Algeria (الجزائر)"],
  ["Argentina", "Uruguay"],
  ["Australia", "Iran"],
  ["Switzerland (Schweiz/Suisse/Svizzera/Svizra)", "Egypt (مِصر)"],
  ["Portugal", "Panama"]
];

const fallbackTeams = {
  "Scotland": { name: "Scotland", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", points: 1518.77 },
  "Türkiye": { name: "Türkiye", flag: "🇹🇷", points: 1579.47 },
  "Republic of Korea": { name: "Republic of Korea", flag: "🇰🇷", points: 1612.55 },
  "Qatar": { name: "Qatar", flag: "🇶🇦", points: 1459.45 },
  "Czechia": { name: "Czechia", flag: "🇨🇿", points: 1484.82 },
  "Uruguay": { name: "Uruguay", flag: "🇺🇾", points: 1673.07 },
  "Iran": { name: "Iran", flag: "🇮🇷", points: 1619.58 },
  "Panama": { name: "Panama", flag: "🇵🇦", points: 1539.16 }
};

const R_MAX = 1907.40;
const R_MIN = 1387.00;
const K = R_MAX - R_MIN;
const DENOMINATOR = 2 * K;
let chart;

function cleanName(name) {
  return name.replace(/ \(.+\)$/g, "");
}

function findTeam(name) {
  return teams.find(t => t.name === name || cleanName(t.name) === name) || fallbackTeams[name];
}

function probA(teamA, teamB) {
  const raw = 0.5 + ((teamA.points - teamB.points) / DENOMINATOR);
  return Math.max(0, Math.min(1, raw));
}

function pct(value) {
  return `${(value * 100).toFixed(3)}%`;
}

function teamLabel(team) {
  return `${team.flag} ${team.name}`;
}

function populateSelects() {
  const a = document.getElementById("teamA");
  const b = document.getElementById("teamB");
  teams.forEach((team, index) => {
    const optionA = document.createElement("option");
    optionA.value = team.name;
    optionA.textContent = `${team.flag} ${team.name} — ${team.points.toFixed(2)}`;
    a.appendChild(optionA);

    const optionB = optionA.cloneNode(true);
    b.appendChild(optionB);
  });
  a.value = "France";
  b.value = "Spain (España)";
}

function updateCalculator() {
  const teamA = findTeam(document.getElementById("teamA").value);
  const teamB = findTeam(document.getElementById("teamB").value);
  if (!teamA || !teamB) return;
  if (teamA.name === teamB.name) {
    document.getElementById("winnerBadge").textContent = "Select two different teams.";
    return;
  }
  const pA = probA(teamA, teamB);
  const pB = 1 - pA;

  document.getElementById("matchTitle").textContent = `${teamLabel(teamA)} vs ${teamLabel(teamB)}`;
  document.getElementById("teamAName").textContent = `${teamLabel(teamA)} wins`;
  document.getElementById("teamBName").textContent = `${teamLabel(teamB)} wins`;
  document.getElementById("probA").textContent = pct(pA);
  document.getElementById("probB").textContent = pct(pB);
  document.getElementById("barA").style.width = `${pA * 100}%`;
  document.getElementById("barB").style.width = `${pB * 100}%`;
  const favorite = pA >= pB ? teamA : teamB;
  const favoriteProb = Math.max(pA, pB);
  document.getElementById("winnerBadge").textContent = `Favorite: ${favorite.flag} ${cleanName(favorite.name)} (${pct(favoriteProb)})`;

  const labels = [`${teamA.flag} ${cleanName(teamA.name)}`, `${teamB.flag} ${cleanName(teamB.name)}`];
  const data = [pA * 100, pB * 100];
  if (!chart) {
    const ctx = document.getElementById("matchChart").getContext("2d");
    chart = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [{
          data,
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: "#edf4ff", font: { family: "Inter", weight: "700" } } },
          tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.raw.toFixed(3)}%` } }
        },
        cutout: "64%"
      }
    });
  } else {
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.update();
  }
}

function populateRankings() {
  const tbody = document.querySelector("#rankingsTable tbody");
  teams.forEach(team => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${team.rank}</td><td>${team.flag} ${team.name}</td><td>${team.points.toFixed(2)}</td>`;
    tbody.appendChild(tr);
  });
}

function populateBracket() {
  const tbody = document.querySelector("#bracketTable tbody");
  roundOf32.forEach((pair, index) => {
    const a = findTeam(pair[0]);
    const b = findTeam(pair[1]);
    if (!a || !b) return;
    const pA = probA(a, b);
    const pB = 1 - pA;
    const fav = pA >= pB ? a : b;
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${index + 1}</td><td>${teamLabel(a)}</td><td>${pct(pA)}</td><td>${teamLabel(b)}</td><td>${pct(pB)}</td><td>${fav.flag} ${cleanName(fav.name)}</td>`;
    tbody.appendChild(tr);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  populateSelects();
  populateRankings();
  populateBracket();
  updateCalculator();
  document.getElementById("teamA").addEventListener("change", updateCalculator);
  document.getElementById("teamB").addEventListener("change", updateCalculator);
  document.getElementById("swapTeams").addEventListener("click", () => {
    const a = document.getElementById("teamA");
    const b = document.getElementById("teamB");
    const tmp = a.value;
    a.value = b.value;
    b.value = tmp;
    updateCalculator();
  });
});
