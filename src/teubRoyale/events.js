const { fight } = require("./engine");
const { fightMessage, roundEnd } = require("./messages");
const { randomArena } = require("./arena");
const { renderRoundTable } = require("./renderer");
const { randomFrom, bilingual, fightStartComments, battleComments, victoryComments } = require("./random");

function wait(seconds) {
  return new Promise(resolve => setTimeout(resolve, seconds * 1000));
}

async function playMatch(match, interaction, delay) {
  const result = fight(match.p1, match.p2);
  const arena = randomArena();
  const comments = [...fightStartComments, ...battleComments, ...victoryComments];
  const commentary = bilingual(randomFrom(comments)).trim();
  await interaction.channel.send(fightMessage(match, result, arena, commentary));
  await wait(delay);
  return result.winner;
}

async function startRound(roundNumber, interaction, matches) {
  await interaction.channel.send(renderRoundTable(roundNumber, matches));
}

async function endRound(roundNumber, delay, interaction) {
  await interaction.channel.send(roundEnd(roundNumber, delay));
}

module.exports = { playMatch, startRound, endRound, wait };
