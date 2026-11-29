const { getEmoji } = require("./profiles");

function fightMessage(match, result, arena, commentary) {
  const winnerEmoji = getEmoji(result.winner.name);
  const loserEmoji = getEmoji(result.loser.name);
  const t4Note = result.t4Counted
    ? ""
    : "\n\nℹ️ L’équipe 4 n’est pas comptée : les deux joueurs doivent l’avoir. / Team 4 is excluded unless both players have one.";

  return `${commentary}

⚔️ **${match.p1.name} VS ${match.p2.name}**
🏟️ ${arena.fr} / ${arena.en}

🏆 ${winnerEmoji} **${result.winner.name} gagne / wins !**
📊 Score : ${winnerEmoji} ${result.winner.name} **${result.winnerScore}** — ${loserEmoji} ${result.loser.name} **${result.loserScore}**${t4Note}`;
}

function champion(player) {
  return `🏆 CHAMPION : ${getEmoji(player.name)} **${player.name}** remporte le tournoi ! / wins the tournament!`;
}

function roundEnd(number, delay) {
  return `⏸️ Fin du round ${number}. Prochain round dans ${delay} seconde(s) / Next round in ${delay} second(s).`;
}

module.exports = { fightMessage, champion, roundEnd };
