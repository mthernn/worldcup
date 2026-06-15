const teams = [
  { name: "Argentina", flag: "🇦🇷", score: 1877.27 },
  { name: "Spain", flag: "🇪🇸", score: 1874.71 },
  { name: "France", flag: "🇫🇷", score: 1870.70 },
  { name: "England", flag: "🏴", score: 1828.02 },
  { name: "Portugal", flag: "🇵🇹", score: 1767.85 },
  { name: "Brazil", flag: "🇧🇷", score: 1765.34 },
  { name: "Morocco", flag: "🇲🇦", score: 1755.62 },
  { name: "Netherlands", flag: "🇳🇱", score: 1749.20 },
  { name: "Germany", flag: "🇩🇪", score: 1743.54 },
  { name: "Belgium", flag: "🇧🇪", score: 1742.24 },
  { name: "Croatia", flag: "🇭🇷", score: 1714.87 },
  { name: "Mexico", flag: "🇲🇽", score: 1700.98 },
  { name: "Colombia", flag: "🇨🇴", score: 1698.35 },
  { name: "United States of America", flag: "🇺🇸", score: 1688.53 },
  { name: "Senegal", flag: "🇸🇳", score: 1684.07 },
  { name: "Uruguay", flag: "🇺🇾", score: 1673.07 },
  { name: "Japan", flag: "🇯🇵", score: 1665.94 },
  { name: "Switzerland", flag: "🇨🇭", score: 1640.92 },
  { name: "Iran", flag: "🇮🇷", score: 1619.58 },
  { name: "Republic of Korea", flag: "🇰🇷", score: 1612.55 },
  { name: "Australia", flag: "🇦🇺", score: 1605.61 },
  { name: "Austria", flag: "🇦🇹", score: 1597.40 },
  { name: "Ecuador", flag: "🇪🇨", score: 1595.76 },
  { name: "Türkiye", flag: "🇹🇷", score: 1579.47 },
  { name: "Algeria", flag: "🇩🇿", score: 1571.03 },
  { name: "Egypt", flag: "🇪🇬", score: 1562.37 },
  { name: "Norway", flag: "🇳🇴", score: 1557.44 },
  { name: "Canada", flag: "🇨🇦", score: 1551.50 },
  { name: "Côte d'Ivoire", flag: "🇨🇮", score: 1543.62 },
  { name: "Panama", flag: "🇵🇦", score: 1539.16 },
  { name: "Scotland", flag: "🏴", score: 1518.77 },
  { name: "Sweden", flag: "🇸🇪", score: 1509.79 },
  { name: "Paraguay", flag: "🇵🇾", score: 1488.05 },
  { name: "Czechia", flag: "🇨🇿", score: 1484.82 },
  { name: "Tunisia", flag: "🇹🇳", score: 1476.41 },
  { name: "Democratic Republic of the Congo", flag: "🇨🇩", score: 1474.43 },
  { name: "Qatar", flag: "🇶🇦", score: 1459.45 },
  { name: "Uzbekistan", flag: "🇺🇿", score: 1458.73 },
  { name: "Iraq", flag: "🇮🇶", score: 1446.28 },
  { name: "Saudi Arabia", flag: "🇸🇦", score: 1423.88 },
  { name: "South Africa", flag: "🇿🇦", score: 1414.88 },
  { name: "Bosnia and Herzegovina", flag: "🇧🇦", score: 1395.19 },
  { name: "Jordan", flag: "🇯🇴", score: 1387.74 },
  { name: "Cabo Verde", flag: "🇨🇻", score: 1371.11 },
  { name: "Ghana", flag: "🇬🇭", score: 1346.88 },
  { name: "Curaçao", flag: "🇨🇼", score: 1287.00 },
  { name: "Haiti", flag: "🇭🇹", score: 1277.67 },
  { name: "New Zealand", flag: "🇳🇿", score: 1275.58 }
];

const R_MAX = Math.max(...teams.map(team => team.score));
const R_MIN = Math.min(...teams.map(team => team.score));
const K = R_MAX - R_MIN;
const T_MAX = 0.68268949213709;

const teamASelect = document.getElementById("teamA");
const teamBSelect = document.getElementById("teamB");
const winProbability = document.getElementById("winProbability");
const drawProbability = document.getElementById("drawProbability");
const lossProbability = document.getElementById("lossProbability");
const winLabel = document.getElementById("winLabel");
const lossLabel = document.getElementById("lossLabel");
const matchSummary = document.getElementById("matchSummary");
const chartCaption = document.getElementById("chartCaption");

function populateSelects() {
  teams.forEach((team, index) => {
    const optionA = document.createElement("option");
    optionA.value = index;
    optionA.textContent = `${team.flag} ${team.name} — ${team.score.toFixed(2)}`;
    teamASelect.appendChild(optionA);

    const optionB = document.createElement("option");
    optionB.value = index;
    optionB.textContent = `${team.flag} ${team.name} — ${team.score.toFixed(2)}`;
    teamBSelect.appendChild(optionB);
  });

  teamASelect.value = "0";
  teamBSelect.value = "47";
}

function probabilityModel(teamA, teamB, isKnockout) {
  const difference = teamA.score - teamB.score;
  const distance = Math.abs(difference);
  const draw = T_MAX * (1 - distance / K);
  const strengthA = 0.5 + difference / (2 * K);
  const strengthB = 0.5 + (teamB.score - teamA.score) / (2 * K);

  if (isKnockout) {
    return {
      win: strengthA,
      draw: 0,
      loss: strengthB,
      rawDraw: draw,
      strengthA,
      strengthB,
      difference,
      distance
    };
  }

  return {
    win: (1 - draw) * strengthA,
    draw,
    loss: (1 - draw) * strengthB,
    rawDraw: draw,
    strengthA,
    strengthB,
    difference,
    distance
  };
}

function percent(value) {
  return `${(value * 100).toFixed(2)}%`;
}

const chart = new Chart(document.getElementById("probabilityChart"), {
  type: "line",
  data: {
    labels: ["Team A Win", "Draw", "Team A Loss"],
    datasets: [{
      label: "Outcome probability",
      data: [0, 0, 0],
      tension: 0.45,
      fill: true,
      pointRadius: 7,
      pointHoverRadius: 10,
      borderWidth: 4
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: "#f5f7fb", font: { weight: "700" } } },
      tooltip: {
        callbacks: {
          label: context => `${context.dataset.label}: ${percent(context.raw)}`
        }
      }
    },
    scales: {
      y: {
        min: 0,
        max: 1,
        ticks: {
          color: "#b8c2d6",
          callback: value => `${Math.round(value * 100)}%`
        },
        grid: { color: "rgba(255,255,255,0.12)" }
      },
      x: {
        ticks: { color: "#b8c2d6" },
        grid: { color: "rgba(255,255,255,0.08)" }
      }
    }
  }
});

function update() {
  const teamA = teams[Number(teamASelect.value)];
  const teamB = teams[Number(teamBSelect.value)];

  if (teamA.name === teamB.name) {
    matchSummary.innerHTML = "Please choose two different teams. The formal model is defined for a match between distinct teams.";
    winProbability.textContent = "--";
    drawProbability.textContent = "--";
    lossProbability.textContent = "--";
    chart.data.datasets[0].data = [0, 0, 0];
    chart.update();
    return;
  }

  const isKnockout = document.querySelector("input[name='matchType']:checked").value === "knockout";
  const result = probabilityModel(teamA, teamB, isKnockout);

  winLabel.textContent = `${teamA.flag} ${teamA.name} wins`;
  lossLabel.textContent = `${teamA.flag} ${teamA.name} loses`;
  winProbability.textContent = percent(result.win);
  drawProbability.textContent = percent(result.draw);
  lossProbability.textContent = percent(result.loss);

  const stronger = result.difference >= 0 ? teamA : teamB;
  const weaker = result.difference >= 0 ? teamB : teamA;

  matchSummary.innerHTML = `
    <strong>${teamA.flag} ${teamA.name}</strong> (${teamA.score.toFixed(2)}) vs.
    <strong>${teamB.flag} ${teamB.name}</strong> (${teamB.score.toFixed(2)}).<br>
    Ranking distance: <strong>${result.distance.toFixed(2)}</strong>. Stronger side by ranking: <strong>${stronger.flag} ${stronger.name}</strong> over <strong>${weaker.flag} ${weaker.name}</strong>.
    ${isKnockout ? `The model estimates a latent draw probability of <strong>${percent(result.rawDraw)}</strong>, then redistributes it by strength share because complete knockout matches cannot end in a draw.` : `The match allows a draw, so the draw probability remains an explicit final outcome.`}
  `;

  chart.data.labels = isKnockout ? [`${teamA.name} Complete Win`, "Complete Draw", `${teamA.name} Complete Loss`] : [`${teamA.name} Win`, "Draw", `${teamA.name} Loss`];
  chart.data.datasets[0].data = [result.win, result.draw, result.loss];
  chartCaption.textContent = isKnockout
    ? "The central draw point is forced to zero because a complete knockout match must produce a winner."
    : "The central draw point is retained as a final match outcome under the three-outcome model.";
  chart.update();
}

populateSelects();
teamASelect.addEventListener("change", update);
teamBSelect.addEventListener("change", update);
document.querySelectorAll("input[name='matchType']").forEach(input => input.addEventListener("change", update));
update();
