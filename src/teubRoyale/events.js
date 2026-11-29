const { fight } = require("./engine");
const { fightMessage, roundEnd } = require("./messages");
const { randomArena } = require("./arena");
const { renderRoundTable } = require("./renderer");

function wait(seconds) {
  return new Promise(resolve => setTimeout(resolve, seconds * 1000));
}

async function playMatch(match, interaction, delay) {
  const result = fight(match.p1, match.p2);
  const arena = randomArena();
  await interaction.channel.send(fightMessage(match, result, arena));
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
