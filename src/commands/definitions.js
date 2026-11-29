const { REST, Routes, SlashCommandBuilder } = require("discord.js");
const config = require("../config");

function buildCommands() {
  return [

    // ---------------- SEARCHPALMON ----------------
    new SlashCommandBuilder()
      .setName("searchpalmon")
      .setDescription("Recherche un Palmon par ID")
      .addStringOption(o =>
        o.setName("id")
          .setDescription("Ex: 033 027")
          .setRequired(true)
      ),

      // ---------------- PALMONS ----------------
    new SlashCommandBuilder()
      .setName("palmons")
      .setDescription("Voir les Palmons d'un pseudo dans la pouponniere")
      .addStringOption(o =>
        o.setName("pseudo")
          .setDescription("Pseudo a rechercher")
          .setRequired(true)
      ),

      // ---------------- ADDPLAYER ----------------
    new SlashCommandBuilder()
      .setName("addplayer")
      .setDescription("Ajouter un joueur")
      .addStringOption(o =>
        o.setName("name")
          .setDescription("Nom du joueur")
          .setRequired(true)
      )
      .addNumberOption(o =>
        o.setName("t1")
          .setDescription("Score T1")
          .setRequired(true)
      )
      .addNumberOption(o =>
        o.setName("t2")
          .setDescription("Score T2")
          .setRequired(true)
      )
      .addNumberOption(o =>
        o.setName("t3")
          .setDescription("Score T3")
          .setRequired(false)
      )
      .addNumberOption(o =>
        o.setName("t4")
          .setDescription("Score T4")
          .setRequired(false)
      ),

      // ---------------- UPGRADE ----------------
    new SlashCommandBuilder()
      .setName("upgrade")
      .setDescription("AmÃ©liorer les stats dâ€™un joueur")
      .addStringOption(o =>
        o.setName("name")
          .setDescription("Nom du joueur")
          .setRequired(true)
      )
      .addNumberOption(o => o.setName("t1").setDescription("Bonus T1"))
      .addNumberOption(o => o.setName("t2").setDescription("Bonus T2"))
      .addNumberOption(o => o.setName("t3").setDescription("Bonus T3"))
      .addNumberOption(o => o.setName("t4").setDescription("Bonus T4")),

    // ---------------- STATS ----------------
    new SlashCommandBuilder()
      .setName("stats")
      .setDescription("Voir stats"),

      //  ---------------- HISTORY ----------------
    new SlashCommandBuilder()
      .setName("history")
      .setDescription("Voir historique")
      .addStringOption(o =>
        o.setName("name")
          .setDescription("Nom du joueur")
          .setRequired(true)
      ),

      // ---------------- TOP ----------------
    new SlashCommandBuilder()
      .setName("top")
      .setDescription("Classement des joueurs (T1)"),

      // ---------------- PLAYERS ----------------
    new SlashCommandBuilder()
      .setName("players")
      .setDescription("Liste des joueurs (sans stats)"),

      // ---------------- PEREFLOFLO ----------------
    new SlashCommandBuilder()
      .setName("perefloflo")
      .setDescription("Introduction du PÃ¨re Floflo"),

      //  ---------------- PINGOUIN ----------------
    new SlashCommandBuilder()
      .setName("penguin")
      .setDescription("Alerter un membre pour un pingouin roi spectral")
      .addUserOption(o =>
        o.setName("membre")
          .setDescription("Membre Ã  prÃ©venir")
          .setRequired(true)
      ),

      // ---------------- SPAM MEDIA ----------------
    new SlashCommandBuilder()
      .setName("spammedia")
      .setDescription("Envoie plusieurs fois une image/gif ou un media alÃ©atoire local")
      .addIntegerOption(o =>
        o.setName("nombre")
          .setDescription("Nombre d'envois, entre 1 et 10")
          .setMinValue(1)
          .setMaxValue(10)
          .setRequired(true)
      )
      .addAttachmentOption(o =>
        o.setName("media")
          .setDescription("Image ou gif Ã  envoyer")
          .setRequired(false)
      )
      .addStringOption(o =>
        o.setName("texte")
          .setDescription("Texte optionnel avec le media")
          .setRequired(false)
      ),

      // ---------------- PUB ----------------
    new SlashCommandBuilder()
      .setName("pub")
      .setDescription("Lance une pause pub avec des medias aleatoires du dossier pub")
      .addIntegerOption(o =>
        o.setName("nombre")
          .setDescription("Nombre de pubs a envoyer, entre 1 et 10")
          .setMinValue(1)
          .setMaxValue(10)
          .setRequired(true)
      ),
    
      //  ---------------- ARCTIQUE ----------------
      new SlashCommandBuilder()
        .setName("arctique")
        .setDescription("Gestion des bases de arctique"),

    // ---------------- ARCHIVE ARCTIQUE ----------------
    new SlashCommandBuilder()
      .setName("archivearctique")
      .setDescription("CrÃ©er une archive des bases arctique")
      .addStringOption(o =>
        o.setName("nom")
          .setDescription("Nom de la guilde adverse pour archive arctique")
          .setRequired(true)
      ),

      // ---------------- CONCOURS TEUB ----------------
      new SlashCommandBuilder()
      .setName("concours-teub")
      .setDescription("Comparer 2 joueurs")
      .addStringOption(o =>
        o.setName("joueur1")
          .setDescription("Premier joueur")
          .setRequired(true)
      )
      .addStringOption(o =>
        o.setName("joueur2")
          .setDescription("DeuxiÃ¨me joueur")
          .setRequired(true)
      ),

      // ---------------- BATTLE ROYALE ----------------
        new SlashCommandBuilder()
        .setName("battle-royale")
        .setDescription("Lancer un tournoi Battle Royale")
        .addStringOption(o =>
          o.setName("mode")
            .setDescription("Mode du tournoi")
            .setRequired(true)
            .addChoices(
              { name: "Bracket", value: "bracket" },
              { name: "Random", value: "random" }
            )
        )
        .addStringOption(o =>
          o.setName("controle")
            .setDescription("Mode de gestion du tournoi")
            .setRequired(true)
            .addChoices(
              { name: "ðŸ¤– Automatique", value: "auto" },
              { name: "ðŸŽ™ï¸ PrÃ©sentateur", value: "manual" }
            )
        )
        .addIntegerOption(o =>
          o.setName("delai")
            .setDescription("DÃ©lai entre les combats (secondes)")
            .setRequired(false)
            .setMinValue(1)
            .setMaxValue(30)
        )
        .addIntegerOption(o =>
          o.setName("delai_round")
            .setDescription("Temps entre les rounds (secondes)")
            .setRequired(false)
            .setMinValue(1)
            .setMaxValue(300)
        )
        .addStringOption(o =>
          o.setName("joueurs")
            .setDescription("Joueurs Ã  inclure (sÃ©parÃ©s par des virgules)")
            .setRequired(false)
        )
        .addStringOption(o =>
          o.setName("exclure")
            .setDescription("Joueurs Ã  exclure (sÃ©parÃ©s par des virgules)")
            .setRequired(false)
        ),

        new SlashCommandBuilder()
        .setName("battle-next")
        .setDescription("Lancer le prochain combat"),
        new SlashCommandBuilder()
        .setName("battle-round")
        .setDescription("Passer au round suivant"),
// ------------ STATS PLAYERS ---------------

          new SlashCommandBuilder()
          .setName("stats-players")
          .setDescription("Voir les puissances totales des joueurs")
          .addStringOption(o =>
            o.setName("mise_a_jour")
              .setDescription("Filtrer les joueurs selon leur derniÃ¨re mise Ã  jour")
              .setRequired(false)
              .addChoices(
                { name: "Tous les joueurs", value: "tous" },
                { name: "Moins de 7 jours", value: "moins_7" },
                { name: "Jusqu'Ã  14 jours", value: "jusqua_14" }
              )
          )

  ].map(command => command.toJSON());
}

async function registerCommands() {
  const rest = new REST({ version: "10" }).setToken(config.token);

  await rest.put(
    Routes.applicationGuildCommands(config.clientId, config.guildId),
    { body: buildCommands() }
  );

  console.log("âœ… Commands OK");
}

module.exports = {
  registerCommands
};

