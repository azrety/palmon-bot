const { postSheetApi } = require("../services/sheets");
const { createBracket } = require("../teubRoyale/bracket");
const { playMatch, startRound, endRound, wait } = require("../teubRoyale/events");
const { createSession, getSession, clearSession } = require("../teubRoyale/session");
const { renderUpcomingRounds } = require("../teubRoyale/renderer");
const { champion: championMessage } = require("../teubRoyale/messages");

module.exports = {
  name: "battle-royale",
  async execute(interaction) {
    await interaction.deferReply();
    const key = interaction.channelId;

    if (getSession(key)) {
      return interaction.editReply("❌ Un tournoi est déjà en cours dans ce salon.");
    }

    const mode = interaction.options.getString("mode");
    const control = interaction.options.getString("controle");
    const delay = interaction.options.getInteger("delai") ?? 5;
    const roundDelay = interaction.options.getInteger("delai_round") ?? 10;
    const includeOption = interaction.options.getString("joueurs");
    const excludeOption = interaction.options.getString("exclure");

    const data = await postSheetApi({ action: "getplayers" });
    if (!data?.success || !Array.isArray(data.players)) {
      return interaction.editReply("❌ Impossible de récupérer la liste des joueurs.");
    }

    let players = data.players.filter(player => player?.name);
    if (includeOption) {
      const included = includeOption.split(",").map(name => name.trim().toLowerCase()).filter(Boolean);
      players = players.filter(player => included.includes(player.name.toLowerCase()));
    }
    if (excludeOption) {
      const excluded = excludeOption.split(",").map(name => name.trim().toLowerCase()).filter(Boolean);
      players = players.filter(player => !excluded.includes(player.name.toLowerCase()));
    }
    if (players.length < 2) {
      return interaction.editReply("❌ Il faut au moins 2 joueurs après application des filtres.");
    }

    const randomize = mode === "random";
    const firstRound = createBracket(players, true);
    const sessionCreated = createSession(key, {
      mode,
      control,
      delai: delay,
      delaiRound: roundDelay,
      roundNumber: 1,
      round: firstRound,
      winners: [],
      currentMatch: 0,
      roundComplete: false,
      channelId: key
    });
    if (!sessionCreated) {
      return interaction.editReply("❌ Un tournoi vient d’être lancé dans ce salon.");
    }

    if (control === "manual") {
      try {
        await startRound(1, interaction, firstRound);
        await interaction.editReply(
          "🏆 Tournoi prêt. Utilisez /battle-next pour lancer chaque combat, puis /battle-round pour passer à la manche suivante."
        );
      } catch (error) {
        clearSession(key);
        throw error;
      }
      return;
    }

    try {
      await interaction.editReply("🏆 Tournoi lancé en mode automatique.");
      let currentRound = firstRound;
      let roundNumber = 1;
      let tournamentChampion = null;

      while (!tournamentChampion) {
        await startRound(roundNumber, interaction, currentRound);
        const winners = [];

        for (const match of currentRound) {
          if (!match.p2) {
            winners.push(match.p1);
            continue;
          }
          winners.push(await playMatch(match, interaction, delay));
        }

        if (winners.length === 1) {
          tournamentChampion = winners[0];
          break;
        }

        await endRound(roundNumber, roundDelay, interaction);
        if (roundNumber === 1 && mode === "bracket") {
          const upcomingRounds = renderUpcomingRounds(firstRound);
          if (upcomingRounds) await interaction.channel.send(upcomingRounds);
        }
        await wait(roundDelay);
        currentRound = createBracket(winners, randomize);
        roundNumber += 1;
      }

      await interaction.channel.send(championMessage(tournamentChampion));
    } finally {
      clearSession(key);
    }
  }
};
