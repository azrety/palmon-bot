function getName(player) {
  return player?.name || "BYE";
}

function renderRoundTable(roundNumber, matches) {
  const rows = matches.map((match, index) => {
    const p1 = getName(match.p1);
    const p2 = getName(match.p2);
    return match.p2
      ? `⚔️ Combat ${index + 1} : ${p1} VS ${p2}`
      : `🛡️ Combat ${index + 1} : ${p1} passe au round suivant (BYE)`;
  });
  return [`🔥 ROUND ${roundNumber}`, ...rows].join("\n");
}

function renderUpcomingRounds(firstRound) {
  let matches = firstRound;
  let roundNumber = 1;
  let message = "";

  while (matches.length > 1) {
    const advancingPlayers = matches.map((match, index) => ({
      name: match.p2 ? `Vainqueur combat ${index + 1}` : getName(match.p1)
    }));
    const nextRound = [];

    for (let i = 0; i < advancingPlayers.length; i += 2) {
      nextRound.push({
        p1: advancingPlayers[i],
        p2: advancingPlayers[i + 1] || null
      });
    }

    roundNumber += 1;
    message += `\n🔥 ROUND ${roundNumber}\n`;
    nextRound.forEach((match, index) => {
      const p1 = getName(match.p1);
      const p2 = getName(match.p2);
      message += match.p2
        ? `⚔️ Vainqueur combat ${index * 2 + 1} VS ${p2}\n`
        : `🛡️ ${p1} VS BYE\n`;
    });
    matches = nextRound;
  }

  return message.trim();
}

module.exports = { renderRoundTable, renderUpcomingRounds };
