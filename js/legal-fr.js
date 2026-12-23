// French (Canada) copy for the two legal pages. English stays in the HTML
// files; the inline script on each page swaps between the two.

export const LEGAL_FR = {
  labels: {
    privacyTitle: "Confidentialité · Bytelette",
    privacyDescription:
      "Ce que Bytelette garde, pourquoi, pendant combien de temps, qui les reçoit et comment exporter ou supprimer vos données.",
    termsTitle: "Conditions d'utilisation · Bytelette",
    termsDescription:
      "Les conditions d'utilisation de Bytelette : comptes, utilisation acceptable, votre code, disponibilité, responsabilité, suspension et loi.",
    brandHome: "Accueil Bytelette",
    back: "Retour à Bytelette",
    switchAria: "Langue",
    english: "English",
    french: "Français"
  },

  privacy: {
    article: `
      <p class="privacy-kicker">Avis de confidentialité</p>
      <h1 class="page-title">Ce que Bytelette garde, et pourquoi</h1>
      <p class="page-lead">Bytelette est un petit site pour apprendre à coder. Cet avis explique quelles données le site garde, pourquoi, pendant combien de temps, qui les reçoit, et comment vous pouvez les consulter, les exporter ou les supprimer. Il est écrit en mots simples.</p>
      <p class="privacy-updated">Dernière mise à jour : 21 décembre 2026 · <span data-build></span></p>

      <section class="privacy-section">
        <h2>Qui gère Bytelette</h2>
        <p>Bytelette est géré par <b>Patrick Lahoud</b>, en Ontario, au Canada. Pour toute question ou demande sur la vie privée, écrivez à <a href="mailto:server.scripting.connect@gmail.com">server.scripting.connect@gmail.com</a>.</p>
        <p>En utilisant Bytelette, vous acceptez cet avis et les <a href="terms.html">Conditions d'utilisation</a>.</p>
      </section>

      <section class="privacy-section">
        <h2>En résumé</h2>
        <ul>
          <li><b>Bytelette n'utilise aucun témoin (cookie).</b> Le site n'utilise pas de témoins publicitaires ni de pixels de suivi.</li>
          <li><b>Pas de publicité, pas de vente.</b> Bytelette ne vend ni ne loue vos données et n'affiche aucune publicité.</li>
          <li><b>Pas de courriel marketing.</b> Bytelette envoie seulement des courriels liés au compte (connexion, confirmation de courriel et réinitialisation du mot de passe). Il n'y a pas de case marketing précochée ni d'infolettre.</li>
          <li><b>Les compteurs de visites n'utilisent ni témoins ni données personnelles.</b> Bytelette compte les pages vues et quelques clics pour chaque visiteur. Il n'y a pas de fenêtre de permission.</li>
          <li><b>Vous gardez le contrôle.</b> Vous pouvez exporter vos progrès ou supprimer votre compte dans Compte, en tout temps.</li>
        </ul>
      </section>

      <section class="privacy-section">
        <h2>Ce que Bytelette garde, et pourquoi</h2>
        <ul>
          <li><b>Courriel du compte.</b> Sert à vous connecter, à envoyer les courriels de connexion et de réinitialisation du mot de passe, et à communiquer avec vous au sujet de votre compte. Bytelette n'envoie aucun courriel marketing.</li>
          <li><b>Nom affiché.</b> Sert à vous saluer et, si vous ajoutez des amis, à montrer votre nom à ces personnes.</li>
          <li><b>Mot de passe haché chez Supabase.</b> Supabase Auth garde votre mot de passe sous forme de hachage à sens unique pour vous connecter. Bytelette ne voit ni ne garde jamais votre mot de passe en clair.</li>
          <li><b>Progrès</b> (<code>public.progress</code>) : leçons terminées, série, journées actives, brouillons de code enregistrés, résultat du test de niveau, historique du jeu quotidien, heures de première réussite et votre préférence de son. Sert à sauvegarder votre place et à la synchroniser entre vos appareils.</li>
          <li><b>Scores quotidiens</b> (<code>public.daily_scores</code>) : la date du casse-tête, votre réponse, votre score, la rareté et les pourcentages de partage. Sert à garder votre historique et votre score de Byte for Byte.</li>
          <li><b>Amis et jeu hebdomadaire</b> : votre nom d'utilisateur, votre code d'ami, votre série et votre dernier jour actif (<code>public.profiles</code>), les demandes d'amis (<code>public.friend_requests</code>), les amitiés (<code>public.friendships</code>), les XP hebdomadaires (<code>public.weekly_xp</code>), les quêtes d'amis (<code>public.friend_quests</code>) et les résultats de la ligue hebdomadaire (<code>public.weekly_results</code>). Sert à montrer les amis, les quêtes et les résultats de la semaine.</li>
          <li><b>Compteurs de visites</b> (<code>public.visits</code> et <code>public.click_events</code>) : le chemin de la page, le nom d'hôte du site d'où vous venez, les balises UTM, un identifiant d'onglet aléatoire, une catégorie d'appareil (téléphone, tablette ou ordinateur) et, pour les clics sortants, le nom d'hôte du site visité. Sert à voir quelles pages et quels liens aident les personnes qui apprennent. Bytelette ne garde pas votre adresse IP, votre courriel, l'identifiant de votre compte ni de témoins dans ces lignes, et ne les relie pas à votre compte même quand vous êtes connecté.</li>
        </ul>
      </section>

      <section class="privacy-section">
        <h2>Sur votre appareil</h2>
        <p>Bytelette n'utilise aucun témoin (cookie). Le site enregistre ces clés dans le stockage local ou le stockage de session de votre navigateur :</p>
        <ul>
          <li><code>bytelette.session.v1</code> (local) : votre session de connexion. Elle contient l'identifiant de votre compte, votre courriel, votre nom affiché et les jetons d'accès et de renouvellement de Supabase. Le mot de passe n'est jamais gardé sur l'appareil.</li>
          <li><code>bytelette.v2</code> (local) : vos progrès, votre série, vos journées actives, vos brouillons de code enregistrés, votre résultat du test de niveau, votre historique du jeu quotidien, vos heures de première réussite et votre préférence de son. <code>bytelette.v2.previous</code> est une copie de secours temporaire utilisée pendant la synchronisation des progrès.</li>
          <li><code>bytelette.owner.v1</code> (local) : l'identifiant du compte à qui appartiennent les progrès locaux.</li>
          <li><code>bytelette.pending.v1</code> (local) : indique que les progrès locaux ont des changements à synchroniser. <code>bytelette.daily.pending.v1</code> contient les scores de Byte for Byte à synchroniser.</li>
          <li><code>bytelette.tour.v1</code> (local) : l'étape de votre visite guidée de départ, gardée par compte.</li>
          <li><code>bytelette.recovery.v1</code> et <code>bytelette.recovery.pkce.v1</code> (local) : une session temporaire de réinitialisation du mot de passe et son vérificateur pendant que vous changez votre mot de passe.</li>
          <li><code>bytelette.analytics.sid.v1</code> (session) : un identifiant d'onglet aléatoire pour les compteurs de visites, créé pour cet onglet et supprimé quand l'onglet se ferme.</li>
          <li><code>bytelette.lesson.view.v1</code> (session) : la diapositive ou la tâche en cours dans une leçon. <code>bytelette.daily-draft.v1</code> (session) contient un brouillon de Byte for Byte dans cet onglet, s'il y en a un.</li>
          <li><code>bytelette.signin.v1</code>, <code>bytelette.afterauth.v1</code> et <code>bytelette.reset.notice.v1</code> (session) : la progression de la connexion, la page à ouvrir après la connexion et un message au sujet d'un lien de réinitialisation.</li>
          <li><code>bytelette.reloaded-for</code> (session) : une petite protection qui empêche les rechargements en boucle après une mise à jour.</li>
        </ul>
        <p>Effacer les données du site dans votre navigateur supprime toutes ces clés. <b>Supprimer mon compte</b> dans Compte supprime aussi toutes les clés <code>bytelette.*</code> de cet appareil.</p>
      </section>

      <section class="privacy-section">
        <h2>Base légale</h2>
        <p><b>Contrat.</b> Bytelette utilise les données de votre compte (courriel, nom affiché, mot de passe haché, progrès, scores quotidiens, amis et jeu hebdomadaire) pour vous fournir le service demandé : connexion, sauvegarde et synchronisation des progrès, jeu quotidien et amis. Sans ces données, Bytelette ne peut pas faire fonctionner votre compte.</p>
        <p><b>Compteurs de visites.</b> Bytelette compte les visites et quelques clics pour voir quelles pages et quels liens aident les personnes qui apprennent. Ces lignes ne contiennent aucune donnée personnelle, n'utilisent aucun témoin et ne sont pas reliées à votre compte.</p>
        <p>Bytelette n'utilise pas les données de votre compte pour la publicité ou le marketing.</p>
      </section>

      <section class="privacy-section">
        <h2>Combien de temps chaque élément est gardé</h2>
        <ul>
          <li><b>Compte, progrès, scores quotidiens, amis et jeu hebdomadaire :</b> jusqu'à ce que vous supprimiez votre compte. Supprimer mon compte efface d'abord vos progrès, puis votre connexion et toutes les lignes liées, tout de suite.</li>
          <li><b>Lignes de compteurs de visites</b> (<code>visits</code> et <code>click_events</code>) : gardées 12 mois, puis supprimées.</li>
          <li><b>Journaux de connexion et de sécurité :</b> Supabase garde ses journaux d'authentification standard aussi longtemps que son service les garde.</li>
          <li><b>Clés locales sur l'appareil :</b> jusqu'à ce que vous effaciez les données du site ou supprimiez votre compte.</li>
        </ul>
      </section>

      <section class="privacy-section">
        <h2>Qui les reçoit, et où</h2>
        <p>Bytelette ne vend ni ne loue vos données et n'affiche aucune publicité. Le site partage des données seulement avec ces fournisseurs, au besoin pour faire fonctionner le service :</p>
        <ul>
          <li><b>Supabase</b> (base de données et connexion) : garde votre compte, vos identifiants de connexion, vos progrès, vos scores quotidiens, vos amis, votre jeu hebdomadaire et les lignes de compteurs de visites. La base de données de ce projet est hébergée à Boardman, en Oregon, aux États-Unis. Supabase envoie aussi les courriels liés au compte.</li>
          <li><b>Surge</b> (hébergement web statique) : sert les fichiers du site Bytelette et garde des journaux de requêtes standard, comme l'adresse IP, l'heure et le type de navigateur.</li>
          <li><b>jsDelivr</b> (réseau de diffusion de contenu) : votre navigateur télécharge l'environnement Python (Pyodide) depuis jsDelivr la première fois que vous exécutez du code. jsDelivr reçoit les détails normaux d'une requête, comme votre adresse IP et votre type de navigateur. Votre code Python s'exécute dans votre navigateur et n'est envoyé ni à Bytelette ni à jsDelivr.</li>
        </ul>
        <p>Les polices viennent des fichiers de Bytelette, donc la page ne fait aucune demande à Google Fonts. Bytelette ne partage aucune donnée avec qui que ce soit d'autre, sauf si la loi l'exige ou si vous nous le demandez.</p>
        <p><b>Transferts à l'extérieur du Canada.</b> Supabase, Surge et jsDelivr traitent des données à l'extérieur du Canada, y compris aux États-Unis et dans d'autres pays où leurs serveurs sont situés. Les lois sur la vie privée y sont peut-être différentes de celles du Canada. Bytelette partage seulement ce qui est nécessaire pour ces services et utilise les protections contractuelles exigées par la loi, comme les clauses contractuelles types lorsqu'elles sont requises. Pour les personnes au Québec, cet avis indique que des données peuvent être transférées à l'extérieur du Québec en vertu de la Loi 25; écrivez-nous pour plus de détails.</p>
      </section>

      <section class="privacy-section">
        <h2>Vos droits</h2>
        <p>Sous réserve des lois de votre région, vous avez le droit de :</p>
        <ul>
          <li><b>Consulter</b> les données personnelles que Bytelette garde à votre sujet.</li>
          <li><b>Corriger</b> les données qui sont fausses ou incomplètes.</li>
          <li><b>Supprimer</b> votre compte et vos données. Vous pouvez le faire vous-même dans Compte.</li>
          <li><b>Exporter</b> vos progrès dans un fichier JSON portable. Vous pouvez le faire vous-même dans Compte.</li>
          <li><b>Vous opposer</b> au traitement ou demander de le restreindre, quand la loi vous donne ce droit.</li>
          <li><b>Porter plainte</b> auprès d'une autorité de protection de la vie privée.</li>
        </ul>
        <p>Pour exercer un droit, écrivez à <a href="mailto:server.scripting.connect@gmail.com">server.scripting.connect@gmail.com</a>. Bytelette répond dans les 30 jours. Nous pouvons vous demander de confirmer que le compte est bien le vôtre. Ces droits sont gratuits.</p>
        <p>Vous pouvez porter plainte auprès du <a href="https://www.priv.gc.ca/" rel="noopener">Commissariat à la protection de la vie privée du Canada (CPVP)</a>, de la <a href="https://www.cai.gouv.qc.ca/" rel="noopener">Commission d'accès à l'information du Québec (CAI)</a> si vous habitez au Québec, ou d'une autorité de protection des données dans l'Union européenne ou au Royaume-Uni (au Royaume-Uni, l'<a href="https://ico.org.uk/" rel="noopener">Information Commissioner's Office</a>).</p>
      </section>

      <section class="privacy-section">
        <h2>Âge minimum</h2>
        <p>Bytelette n'est pas destiné aux enfants de moins de 13 ans. Dans l'Espace économique européen (EEE) et au Royaume-Uni, vous devez avoir 16 ans ou plus pour créer un compte. Si vous avez moins de 16 ans à ces endroits, ne créez pas de compte.</p>
        <p>Si un parent ou un tuteur croit qu'un enfant de moins de 13 ans a créé un compte, écrivez à <a href="mailto:server.scripting.connect@gmail.com">server.scripting.connect@gmail.com</a> et nous le supprimerons.</p>
      </section>

      <section class="privacy-section" id="visit-counts">
        <h2>Compteurs de visites</h2>
        <p>Bytelette compte les pages vues et quelques clics, comme ouvrir le jeu quotidien ou commencer l'inscription, pour chaque visiteur. Le site n'utilise aucun témoin et ne garde aucune donnée personnelle dans ces lignes. Il n'y a pas de fenêtre de permission.</p>
      </section>

      <section class="privacy-section">
        <h2>Exporter et supprimer</h2>
        <p><b>Exporter mes progrès</b> dans Compte télécharge un fichier JSON sur votre appareil. Il contient le nom et le courriel de votre compte, ainsi que vos progrès enregistrés, votre historique du jeu quotidien, vos brouillons et vos préférences. Il ne contient ni votre mot de passe ni vos jetons d'accès.</p>
        <p><b>Supprimer mon compte</b> dans Compte vous demande d'abord de confirmer. Cette action supprime votre utilisateur Supabase et ses lignes, dont les progrès, les scores quotidiens, le profil, les amis, les XP hebdomadaires, les quêtes et les résultats de la ligue. Elle vous déconnecte ensuite et efface les données de Bytelette sur cet appareil. Cette action est irréversible. Exportez vos progrès d'abord si vous voulez une copie. Si vous ne pouvez pas vous connecter, écrivez à <a href="mailto:server.scripting.connect@gmail.com">server.scripting.connect@gmail.com</a> à partir du courriel du compte.</p>
      </section>

      <section class="privacy-section">
        <h2>Modifications de cet avis</h2>
        <p>Quand cet avis change, la nouvelle version est mise en ligne sur cette page en premier, avec une nouvelle date de « Dernière mise à jour ». Si un changement exige votre consentement en vertu de la loi, Bytelette vous le demandera.</p>
      </section>

      <section class="privacy-section">
        <h2>Contact</h2>
        <p>Patrick Lahoud, Ontario, Canada. Courriel : <a href="mailto:server.scripting.connect@gmail.com">server.scripting.connect@gmail.com</a>. Voir aussi les <a href="terms.html">Conditions d'utilisation</a>.</p>
      </section>`,
    footer:
      '<span>Apprendre à coder, un petit octet à la fois.</span>\n      <span class="privacy-foot-links"><a href="index.html">Accueil</a> · <a href="privacy.html">Confidentialité</a> · <a href="terms.html">Conditions</a> · <span data-build></span></span>'
  },

  terms: {
    article: `
      <p class="privacy-kicker">Conditions d'utilisation</p>
      <h1 class="page-title">Les conditions simples pour utiliser Bytelette</h1>
      <p class="page-lead">Ces conditions sont l'entente entre vous et Bytelette. Elles sont courtes et écrites en mots simples. Veuillez les lire, ainsi que l'<a href="privacy.html">Avis de confidentialité</a>, avant de créer un compte.</p>
      <p class="privacy-updated">Dernière mise à jour : 20 décembre 2026 · <span data-build></span></p>

      <section class="privacy-section">
        <h2>Qui fournit Bytelette</h2>
        <p>Bytelette est fourni par <b>Patrick Lahoud</b>, en Ontario, au Canada. Vous pouvez nous joindre à <a href="mailto:server.scripting.connect@gmail.com">server.scripting.connect@gmail.com</a>. Bytelette est un petit site pour apprendre à coder avec des leçons de Python, un jeu quotidien, une fiche de référence et des amis.</p>
      </section>

      <section class="privacy-section">
        <h2>Qui peut utiliser Bytelette</h2>
        <p>Vous devez avoir au moins 13 ans pour utiliser Bytelette. Dans l'Espace économique européen (EEE) et au Royaume-Uni, vous devez avoir 16 ans ou plus pour créer un compte. Si vous n'avez pas atteint l'âge de la majorité dans votre région, utilisez Bytelette avec la permission d'un parent ou d'un tuteur.</p>
        <p>Si nous apprenons qu'un enfant de moins de 13 ans a créé un compte, nous le supprimerons. Un parent ou un tuteur peut nous écrire pour le demander.</p>
      </section>

      <section class="privacy-section">
        <h2>Règles du compte</h2>
        <ul>
          <li><b>Un compte par personne.</b> Ne créez pas de comptes supplémentaires pour contourner une limite, une suspension ou les règles.</li>
          <li><b>Utilisez un vrai courriel que vous consultez.</b> C'est ce qui sert à vous connecter et à réinitialiser votre mot de passe.</li>
          <li><b>Gardez votre mot de passe en sécurité.</b> Ne partagez pas votre mot de passe et ne laissez pas une autre personne utiliser votre compte. Dites-nous si vous croyez que quelqu'un l'a utilisé.</li>
          <li><b>Vous êtes responsable de l'activité sur votre compte.</b> Si vous partagez un appareil, déconnectez-vous quand vous avez terminé.</li>
        </ul>
        <p>En créant un compte, vous acceptez ces Conditions et l'Avis de confidentialité. Nous n'envoyons pas de courriel marketing et il n'y a aucune case marketing à cocher.</p>
      </section>

      <section class="privacy-section">
        <h2>Utilisation acceptable</h2>
        <p>Bytelette est un endroit pour apprendre. Veuillez l'utiliser de façon juste. Vous ne devez pas :</p>
        <ul>
          <li><b>Tricher le correcteur.</b> N'essayez pas de tromper, de contourner ou d'automatiser les leçons ou le correcteur pour qu'un travail soit marqué comme réussi alors que vous ne l'avez pas fait. Ne copiez ni ne partagez les réponses des tâches notées pour simuler des progrès.</li>
          <li><b>Attaquer ou pirater le service.</b> Ne brisez pas la sécurité, ne cherchez pas de failles, ne surchargez pas le site, n'envoyez pas de pourriels, n'utilisez pas de robots pour recueillir le contenu ou de grandes quantités de données, et ne dérangez pas les autres personnes qui apprennent.</li>
          <li><b>Publier du contenu illégal ou nuisible.</b> N'utilisez pas les noms, les messages, les renseignements sur les amis ni aucune autre partie de Bytelette pour publier du contenu illégal, haineux, harcelant, sexuel, contrefait ou autrement nuisible.</li>
          <li><b>Mal utiliser les données d'autres personnes.</b> Ne recueillez ni ne partagez les données personnelles d'une autre personne qui apprend sans sa permission.</li>
        </ul>
      </section>

      <section class="privacy-section">
        <h2>Votre code et vos progrès</h2>
        <p>Votre code et vos progrès vous appartiennent. Bytelette ne revendique aucun droit de propriété sur le code que vous écrivez ni sur les progrès que vous faites.</p>
        <p>Vous donnez à Bytelette la permission de garder, de copier et de montrer votre code, vos progrès, votre nom affiché, les renseignements sur vos amis et vos scores quotidiens seulement au besoin pour faire fonctionner le service pour vous : sauvegarder votre travail, synchroniser entre vos appareils, montrer vos amis et faire fonctionner le jeu quotidien. Vous pouvez exporter ou supprimer vos progrès dans Compte en tout temps.</p>
      </section>

      <section class="privacy-section">
        <h2>Service gratuit, fourni tel quel</h2>
        <p>Bytelette est gratuit. Il est fourni « tel quel » et « selon la disponibilité ». Nous travaillons pour le garder en ligne, mais nous ne promettons pas qu'il sera toujours disponible, qu'il sera sans erreur, ni que vos progrès ne seront jamais perdus. Les leçons, les fonctionnalités, les limites et les services de tiers comme l'environnement Python peuvent changer ou s'arrêter en tout temps.</p>
        <p>Gardez votre propre copie de ce qui est important. Vous pouvez télécharger vos progrès avec <b>Exporter mes progrès</b> dans Compte.</p>
      </section>

      <section class="privacy-section">
        <h2>Limite de responsabilité</h2>
        <p>Dans la mesure permise par la loi, Bytelette et Patrick Lahoud ne sont pas responsables des pertes indirectes, accessoires, particulières ou consécutives, ni des pertes de données, de progrès, de profits ou de temps, qui découlent de votre utilisation de Bytelette ou de l'impossibilité de l'utiliser.</p>
        <p>Aucune disposition de ces Conditions ne limite ni n'exclut un droit ou un recours qui ne peut être limité ou exclu par la loi, y compris vos droits comme consommateur. Si une loi de votre province, de votre État ou de votre pays vous donne des droits qui vont à l'encontre de ces Conditions, ces droits restent et prévalent.</p>
      </section>

      <section class="privacy-section">
        <h2>Suspension et fermeture de comptes</h2>
        <p>Si un compte enfreint ces Conditions, crée un risque pour la sécurité ou sert à quelque chose d'illégal, nous pouvons le suspendre ou le supprimer. Quand c'est juste et possible, nous vous dirons pourquoi. Vous pouvez supprimer votre propre compte en tout temps dans Compte, ou nous écrire si vous ne pouvez pas vous connecter.</p>
      </section>

      <section class="privacy-section">
        <h2>Loi et différends</h2>
        <p>Ces Conditions sont régies par les lois de l'Ontario et par les lois du Canada qui s'y appliquent. Les tribunaux de l'Ontario ont compétence, sauf si la loi de votre région vous donne le droit de vous adresser à un autre tribunal. Les droits des consommateurs qui ne peuvent être renoncés restent en vigueur.</p>
      </section>

      <section class="privacy-section">
        <h2>Modifications de ces Conditions</h2>
        <p>Quand ces Conditions changent, la nouvelle version est mise en ligne sur cette page en premier, avec une nouvelle date de « Dernière mise à jour ». Si un changement exige votre consentement en vertu de la loi, Bytelette vous le demandera. Si vous n'acceptez pas les nouvelles Conditions, vous pouvez cesser d'utiliser Bytelette et supprimer votre compte.</p>
      </section>

      <section class="privacy-section">
        <h2>Contact</h2>
        <p>Patrick Lahoud, Ontario, Canada. Courriel : <a href="mailto:server.scripting.connect@gmail.com">server.scripting.connect@gmail.com</a>. Voir aussi l'<a href="privacy.html">Avis de confidentialité</a>.</p>
      </section>`,
    footer:
      '<span>Apprendre à coder, un petit octet à la fois.</span>\n      <span class="privacy-foot-links"><a href="index.html">Accueil</a> · <a href="privacy.html">Confidentialité</a> · <a href="terms.html">Conditions</a> · <span data-build></span></span>'
  }
};
