const DATA_PATH = "./data/worldcup2026.json";

const state = {
  data: null,
  picks: {
    group: {},
    knockout: {}
  }
};

const roundOrder = [
  "Round of 32",
  "Round of 16",
  "Quarter-final",
  "Semi-final",
  "Third Place",
  "Final"
];

const TEAM_CODES = {
  Mexico: "MX",
  "South Africa": "ZA",
  "Korea Republic": "KR",
  Czechia: "CZ",
  Switzerland: "CH",
  Canada: "CA",
  "Bosnia and Herzegovina": "BA",
  Qatar: "QA",
  Brazil: "BR",
  Morocco: "MA",
  Scotland: "GB",
  Haiti: "HT",
  USA: "US",
  Australia: "AU",
  Paraguay: "PY",
  Turkiye: "TR",
  Germany: "DE",
  "Cote d'Ivoire": "CI",
  Ecuador: "EC",
  Curacao: "CW",
  Netherlands: "NL",
  Japan: "JP",
  Sweden: "SE",
  Tunisia: "TN",
  Egypt: "EG",
  "IR Iran": "IR",
  Belgium: "BE",
  "New Zealand": "NZ",
  Spain: "ES",
  Uruguay: "UY",
  "Cabo Verde": "CV",
  "Saudi Arabia": "SA",
  France: "FR",
  Norway: "NO",
  Senegal: "SN",
  Iraq: "IQ",
  Argentina: "AR",
  Austria: "AT",
  Algeria: "DZ",
  Jordan: "JO",
  Colombia: "CO",
  Portugal: "PT",
  "Congo DR": "CD",
  Uzbekistan: "UZ",
  England: "GB",
  Ghana: "GH",
  Croatia: "HR",
  Panama: "PA"
};

const groupsGrid = document.getElementById("groups-grid");
const knockoutGrid = document.getElementById("knockout-grid");
const championName = document.getElementById("champion-name");
const resetBtn = document.getElementById("reset-btn");
const randomBtn = document.getElementById("random-btn");
const officialBtn = document.getElementById("official-btn");

const MAX_GOALS = 20;

const OFFICIAL_GROUP_RESULTS = {
  400021440: { home: 1, away: 1 },
  400021441: { home: 2, away: 1 },
  400021442: { home: 1, away: 0 },
  400021443: { home: 2, away: 0 },
  400021444: { home: 0, away: 3 },
  400021445: { home: 1, away: 0 },
  400021446: { home: 4, away: 1 },
  400021447: { home: 1, away: 1 },
  400021448: { home: 3, away: 1 },
  400021449: { home: 1, away: 1 },
  400021450: { home: 6, away: 0 },
  400021451: { home: 2, away: 1 },
  400021452: { home: 4, away: 2 },
  400021453: { home: 0, away: 1 },
  400021454: { home: 0, away: 1 },
  400021455: { home: 0, away: 3 },
  400021456: { home: 1, away: 1 },
  400021457: { home: 3, away: 0 },
  400021458: { home: 4, away: 1 },
  400021459: { home: 3, away: 2 },
  400021460: { home: 0, away: 1 },
  400021461: { home: 0, away: 0 },
  400021462: { home: 2, away: 0 },
  400021463: { home: 2, away: 0 },
  400021464: { home: 7, away: 1 },
  400021465: { home: 0, away: 0 },
  400021466: { home: 2, away: 1 },
  400021467: { home: 1, away: 0 },
  400021468: { home: 0, away: 2 },
  400021469: { home: 2, away: 1 },
  400021470: { home: 2, away: 2 },
  400021471: { home: 1, away: 1 },
  400021472: { home: 5, away: 1 },
  400021473: { home: 1, away: 3 },
  400021474: { home: 5, away: 1 },
  400021475: { home: 0, away: 4 },
  400021476: { home: 2, away: 2 },
  400021477: { home: 0, away: 0 },
  400021478: { home: 1, away: 1 },
  400021479: { home: 1, away: 1 },
  400021480: { home: 1, away: 3 },
  400021481: { home: 1, away: 5 },
  400021482: { home: 0, away: 0 },
  400021483: { home: 4, away: 0 },
  400021484: { home: 0, away: 1 },
  400021485: { home: 0, away: 0 },
  400021486: { home: 1, away: 1 },
  400021487: { home: 2, away: 2 },
  400021488: { home: 1, away: 4 },
  400021489: { home: 1, away: 4 },
  400021490: { home: 3, away: 1 },
  400021491: { home: 3, away: 2 },
  400021492: { home: 3, away: 0 },
  400021493: { home: 5, away: 0 },
  400021494: { home: 2, away: 0 },
  400021495: { home: 1, away: 3 },
  400021496: { home: 3, away: 0 },
  400021497: { home: 3, away: 3 },
  400021498: { home: 3, away: 1 },
  400021499: { home: 1, away: 2 },
  400021500: { home: 3, away: 1 },
  400021501: { home: 1, away: 0 },
  400021502: { home: 1, away: 1 },
  400021503: { home: 5, away: 0 },
  400021504: { home: 1, away: 3 },
  400021505: { home: 0, away: 0 },
  400021506: { home: 0, away: 0 },
  400021507: { home: 4, away: 2 },
  400021508: { home: 0, away: 2 },
  400021509: { home: 2, away: 1 },
  400021510: { home: 1, away: 0 },
  400021511: { home: 0, away: 1 }
};

init().catch((error) => {
  console.error(error);
});

async function init() {
  const response = await fetch(DATA_PATH);
  state.data = await response.json();

  for (const match of state.data.groupMatches) {
    state.picks.group[match.id] = createEmptyGroupScore();
  }
  for (const match of state.data.knockoutMatches) {
    state.picks.knockout[match.id] = null;
  }

  bindActions();
  render();
}

function bindActions() {
  resetBtn.addEventListener("click", () => {
    for (const key of Object.keys(state.picks.group)) {
      state.picks.group[key] = createEmptyGroupScore();
    }
    for (const key of Object.keys(state.picks.knockout)) {
      state.picks.knockout[key] = null;
    }
    render();
  });

  randomBtn.addEventListener("click", () => {
    for (const key of Object.keys(state.picks.group)) {
      const homeGoals = Math.floor(Math.random() * 6);
      let awayGoals = Math.floor(Math.random() * 6);

      if (Math.random() < 0.33) {
        awayGoals = homeGoals;
      }

      state.picks.group[key] = {
        home: homeGoals,
        away: awayGoals
      };
    }
    render();

    // Fill knockout after teams are resolved.
    const resolved = resolveKnockout(state.data, computeStandingsAndQualifiers());
    for (const match of state.data.knockoutMatches) {
      const teams = resolved.teamByMatch[match.id] || { home: null, away: null };
      if (teams.home && teams.away) {
        state.picks.knockout[match.id] = Math.random() > 0.5 ? "home" : "away";
      }
    }
    render();
  });

  if (officialBtn) {
    officialBtn.addEventListener("click", () => {
      for (const match of state.data.groupMatches) {
        const result = OFFICIAL_GROUP_RESULTS[match.id];
        state.picks.group[match.id] = result
          ? { home: result.home, away: result.away }
          : createEmptyGroupScore();
      }

      for (const key of Object.keys(state.picks.knockout)) {
        state.picks.knockout[key] = null;
      }

      render();
    });
  }
}

function render() {
  const standingsPack = computeStandingsAndQualifiers();
  renderGroups(standingsPack.tables);
  renderKnockout(standingsPack);
  renderChampion(standingsPack);
}

function renderGroups(tables) {
  groupsGrid.innerHTML = "";

  const groupedMatches = groupBy(state.data.groupMatches, (m) => m.group);
  const letters = Object.keys(state.data.groups).sort();

  for (const letter of letters) {
    const card = document.createElement("article");
    card.className = "group-card";

    const heading = document.createElement("h3");
    heading.textContent = `Group ${letter}`;
    card.appendChild(heading);

    const matches = groupedMatches.get(letter) || [];
    for (const match of matches) {
      const matchEl = document.createElement("div");
      matchEl.className = "match";

      const title = document.createElement("div");
      title.className = "match__title";
      title.textContent = `${formatTeam(match.home)} vs ${formatTeam(match.away)}`;

      const sub = document.createElement("div");
      sub.className = "match__sub";
      sub.textContent = `Enter the exact score for Match ID ${match.id}`;

      const scoreline = document.createElement("div");
      scoreline.className = "scoreline";

      scoreline.appendChild(buildScoreInput(match.id, "home", match.home));

      const dash = document.createElement("span");
      dash.className = "scoreline__dash";
      dash.textContent = "-";
      scoreline.appendChild(dash);

      scoreline.appendChild(buildScoreInput(match.id, "away", match.away));

      matchEl.append(title, sub, scoreline);
      card.appendChild(matchEl);
    }

    card.appendChild(renderTable(tables[letter]));
    groupsGrid.appendChild(card);
  }
}

function renderTable(rows) {
  const table = document.createElement("table");
  table.className = "table";

  table.innerHTML = `
    <thead>
      <tr>
        <th>#</th>
        <th>Team</th>
        <th>MP</th>
        <th>W</th>
        <th>D</th>
        <th>L</th>
        <th>GF</th>
        <th>GA</th>
        <th>GD</th>
        <th>Pts</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const tbody = table.querySelector("tbody");
  rows.forEach((row, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${formatTeam(row.team)}</td>
      <td>${row.mp}</td>
      <td>${row.w}</td>
      <td>${row.d}</td>
      <td>${row.l}</td>
      <td>${row.gf}</td>
      <td>${row.ga}</td>
      <td>${row.gd}</td>
      <td>${row.pts}</td>
    `;
    tbody.appendChild(tr);
  });

  return table;
}

function buildScoreInput(matchId, side, teamName) {
  const label = document.createElement("label");
  label.className = "scoreline__side";

  const text = document.createElement("span");
  text.className = "scoreline__team";
  text.textContent = formatTeam(teamName);

  const input = document.createElement("input");
  input.className = "scoreline__input";
  input.type = "number";
  input.min = "0";
  input.max = String(MAX_GOALS);
  input.step = "1";
  input.inputMode = "numeric";
  input.value = state.picks.group[matchId]?.[side] ?? "";
  input.setAttribute("aria-label", `${formatTeam(teamName)} goals`);

  input.addEventListener("change", () => {
    const current = state.picks.group[matchId] || createEmptyGroupScore();
    state.picks.group[matchId] = {
      ...current,
      [side]: normalizeGoals(input.value)
    };
    render();
  });

  label.append(text, input);
  return label;
}

function renderKnockout(standingsPack) {
  knockoutGrid.innerHTML = "";

  const resolved = resolveKnockout(state.data, standingsPack);

  for (const round of roundOrder) {
    const box = document.createElement("section");
    box.className = "round";

    const title = document.createElement("h3");
    title.textContent = round;
    box.appendChild(title);

    const matches = state.data.knockoutMatches.filter((m) => m.round === round);
    for (const match of matches) {
      const kEl = document.createElement("div");
      kEl.className = "kmatch";

      const meta = document.createElement("div");
      meta.className = "kmatch__meta";
      meta.textContent = `Match ${match.id}`;

      const teams = resolved.teamByMatch[match.id] || { home: null, away: null };
      const winner = resolved.winnerByMatch[match.id] || null;

      const teamsEl = document.createElement("div");
      teamsEl.className = "kmatch__teams";
      teamsEl.appendChild(buildKnockoutChoice(match.id, "home", teams.home));
      teamsEl.appendChild(buildKnockoutChoice(match.id, "away", teams.away));

      const status = document.createElement("div");
      status.className = "match__sub";
      status.textContent = winner ? `Advances: ${formatTeam(winner)}` : "Select a winner";

      kEl.append(meta, teamsEl, status);
      box.appendChild(kEl);
    }

    knockoutGrid.appendChild(box);
  }
}

function buildKnockoutChoice(matchId, side, teamName) {
  const btn = document.createElement("button");
  btn.className = "winner";
  btn.dataset.side = side;

  if (!teamName) {
    btn.textContent = "TBD";
    btn.disabled = true;
    return btn;
  }

  btn.textContent = formatTeam(teamName);
  if (state.picks.knockout[matchId] === side) {
    btn.classList.add("is-selected");
  }

  btn.addEventListener("click", () => {
    state.picks.knockout[matchId] = state.picks.knockout[matchId] === side ? null : side;
    render();
  });

  return btn;
}

function renderChampion(standingsPack) {
  const resolved = resolveKnockout(state.data, standingsPack);
  const champion = resolved.winnerByMatch[104] || null;
  championName.textContent = champion
    ? formatTeam(champion)
    : "Complete your predictions to crown a winner.";
}

function formatTeam(teamName) {
  if (!teamName) {
    return "TBD";
  }

  const code = TEAM_CODES[teamName];
  if (!code) {
    return teamName;
  }

  return `${flagFromCode(code)} ${teamName}`;
}

function flagFromCode(code) {
  return code
    .toUpperCase()
    .split("")
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join("");
}

function computeStandingsAndQualifiers() {
  const tables = {};

  for (const [group, teams] of Object.entries(state.data.groups)) {
    const table = teams.map((team) => ({
      team,
      group,
      mp: 0,
      w: 0,
      d: 0,
      l: 0,
      pts: 0,
      gf: 0,
      ga: 0,
      gd: 0
    }));

    const byTeam = new Map(table.map((r) => [r.team, r]));

    const matches = state.data.groupMatches.filter((m) => m.group === group);
    for (const match of matches) {
      const pick = state.picks.group[match.id];
      if (!pick || pick.home === null || pick.away === null) {
        continue;
      }

      const home = byTeam.get(match.home);
      const away = byTeam.get(match.away);
      const hg = pick.home;
      const ag = pick.away;

      home.mp += 1;
      away.mp += 1;

      home.gf += hg;
      home.ga += ag;
      away.gf += ag;
      away.ga += hg;

      if (hg > ag) {
        home.pts += 3;
        home.w += 1;
        away.l += 1;
      } else if (hg < ag) {
        away.pts += 3;
        away.w += 1;
        home.l += 1;
      } else {
        home.pts += 1;
        away.pts += 1;
        home.d += 1;
        away.d += 1;
      }
    }

    for (const row of table) {
      row.gd = row.gf - row.ga;
    }

    tables[group] = rankGroupTable(table, matches);
  }

  const groupWinners = {};
  const groupRunnersUp = {};
  const thirdPlaced = [];

  for (const [group, rows] of Object.entries(tables)) {
    groupWinners[group] = rows[0]?.team || null;
    groupRunnersUp[group] = rows[1]?.team || null;
    if (rows[2]) {
      thirdPlaced.push(rows[2]);
    }
  }

  thirdPlaced.sort(sortGroupRows);
  const bestThird = thirdPlaced.slice(0, 8);

  return {
    tables,
    groupWinners,
    groupRunnersUp,
    thirdPlaced,
    bestThird
  };
}

function sortGroupRows(a, b) {
  return (
    b.pts - a.pts ||
    b.gd - a.gd ||
    b.gf - a.gf ||
    a.team.localeCompare(b.team)
  );
}

function rankGroupTable(table, matches) {
  const byPoints = new Map();
  for (const row of table) {
    if (!byPoints.has(row.pts)) {
      byPoints.set(row.pts, []);
    }
    byPoints.get(row.pts).push(row);
  }

  const pointBuckets = [...byPoints.keys()].sort((a, b) => b - a);
  const ranked = [];

  for (const pts of pointBuckets) {
    const tied = byPoints.get(pts);
    if (tied.length === 1) {
      ranked.push(tied[0]);
      continue;
    }

    const tiedNames = new Set(tied.map((t) => t.team));
    const h2h = new Map(
      tied.map((t) => [t.team, { pts: 0, gf: 0, ga: 0, gd: 0 }])
    );

    for (const match of matches) {
      if (!tiedNames.has(match.home) || !tiedNames.has(match.away)) {
        continue;
      }

      const pick = state.picks.group[match.id];
      if (!pick || pick.home === null || pick.away === null) {
        continue;
      }

      const hg = pick.home;
      const ag = pick.away;
      const h = h2h.get(match.home);
      const a = h2h.get(match.away);

      h.gf += hg;
      h.ga += ag;
      a.gf += ag;
      a.ga += hg;

      if (hg > ag) {
        h.pts += 3;
      } else if (ag > hg) {
        a.pts += 3;
      } else {
        h.pts += 1;
        a.pts += 1;
      }
    }

    for (const teamName of tiedNames) {
      const row = h2h.get(teamName);
      row.gd = row.gf - row.ga;
    }

    tied.sort((a, b) => {
      const ah = h2h.get(a.team);
      const bh = h2h.get(b.team);

      return (
        bh.pts - ah.pts ||
        bh.gd - ah.gd ||
        bh.gf - ah.gf ||
        b.gd - a.gd ||
        b.gf - a.gf ||
        a.team.localeCompare(b.team)
      );
    });

    ranked.push(...tied);
  }

  return ranked;
}

function createEmptyGroupScore() {
  return { home: null, away: null };
}

function normalizeGoals(value) {
  if (value === "" || value === null || value === undefined) {
    return null;
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0) {
    return null;
  }

  return Math.min(parsed, MAX_GOALS);
}

function resolveKnockout(data, standingsPack) {
  const teamByMatch = {};
  const winnerByMatch = {};
  const loserByMatch = {};

  const thirdAssignments = assignThirdPlacedTeams(data.knockoutMatches, standingsPack.bestThird);

  for (const match of data.knockoutMatches) {
    teamByMatch[match.id] = {
      home: resolveRef(match.homeRef, standingsPack, winnerByMatch, loserByMatch, thirdAssignments),
      away: resolveRef(match.awayRef, standingsPack, winnerByMatch, loserByMatch, thirdAssignments)
    };

    const pick = state.picks.knockout[match.id];
    const home = teamByMatch[match.id].home;
    const away = teamByMatch[match.id].away;

    if (pick === "home" && home) {
      winnerByMatch[match.id] = home;
      loserByMatch[match.id] = away || null;
    } else if (pick === "away" && away) {
      winnerByMatch[match.id] = away;
      loserByMatch[match.id] = home || null;
    }
  }

  return { teamByMatch, winnerByMatch, loserByMatch };
}

function resolveRef(ref, standingsPack, winnerByMatch, loserByMatch, thirdAssignments) {
  if (!ref) {
    return null;
  }

  if (/^1[A-L]$/.test(ref)) {
    return standingsPack.groupWinners[ref[1]] || null;
  }

  if (/^2[A-L]$/.test(ref)) {
    return standingsPack.groupRunnersUp[ref[1]] || null;
  }

  if (/^W\d+$/.test(ref)) {
    return winnerByMatch[Number(ref.slice(1))] || null;
  }

  if (/^L\d+$/.test(ref)) {
    return loserByMatch[Number(ref.slice(1))] || null;
  }

  if (/^3[A-L]+$/.test(ref) || ref === "3BEST") {
    return thirdAssignments[ref] || null;
  }

  return null;
}

function assignThirdPlacedTeams(knockoutMatches, bestThird) {
  const thirdSlots = knockoutMatches
    .filter((m) => m.round === "Round of 32")
    .flatMap((m) => [m.homeRef, m.awayRef])
    .filter((ref) => /^3[A-L]+$/.test(ref) || ref === "3BEST");

  const uniqueSlots = [...new Set(thirdSlots)];
  const byGroup = new Map(bestThird.map((t) => [t.group, t.team]));

  const domains = uniqueSlots.map((slot) => {
    if (slot === "3BEST") {
      return { slot, allowed: bestThird.map((t) => t.group) };
    }

    const allowedGroups = slot.slice(1).split("");
    return {
      slot,
      allowed: allowedGroups.filter((g) => byGroup.has(g))
    };
  });

  domains.sort((a, b) => a.allowed.length - b.allowed.length);

  const assignedGroups = new Set();
  const assignment = {};

  function backtrack(index) {
    if (index === domains.length) {
      return true;
    }

    const current = domains[index];
    for (const group of current.allowed) {
      if (assignedGroups.has(group)) {
        continue;
      }
      assignedGroups.add(group);
      assignment[current.slot] = byGroup.get(group);

      if (backtrack(index + 1)) {
        return true;
      }

      assignedGroups.delete(group);
      delete assignment[current.slot];
    }

    return false;
  }

  backtrack(0);
  return assignment;
}

function groupBy(items, keyFn) {
  const map = new Map();
  for (const item of items) {
    const key = keyFn(item);
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key).push(item);
  }
  return map;
}
