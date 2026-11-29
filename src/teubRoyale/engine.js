function getStat(player, key) {
  const value = Number(player?.[key]);
  return Number.isFinite(value) ? value : 0;
}

function getScore(player, includeT4 = true) {
  const keys = includeT4 ? ["t1", "t2", "t3", "t4"] : ["t1", "t2", "t3"];
  return keys.reduce((total, key) => total + getStat(player, key), 0);
}

function fight(player1, player2) {
  const t4Counted = getStat(player1, "t4") !== 0 && getStat(player2, "t4") !== 0;
  const score1 = getScore(player1, t4Counted);
  const score2 = getScore(player2, t4Counted);
  const winner = score1 >= score2 ? player1 : player2;
  const loser = winner === player1 ? player2 : player1;

  return {
    winner,
    loser,
    t4Counted,
    winnerScore: Number((winner === player1 ? score1 : score2).toFixed(2)),
    loserScore: Number((loser === player1 ? score1 : score2).toFixed(2))
  };
}

module.exports = { fight, getScore };
