import type { Dictionary } from "./types";

export const fr: Dictionary = {
  meta: {
    siteName: "Rajashekar Madapathi",
    tagline: "Product builder : des opérations au logiciel livré",
    description:
      "J'écris la spécification, puis je construis le produit. Auteur du PRD et développeur unique d'Atlas, un système d'exploitation de 18 modules pour ateliers de vélos électriques. Portfolio produit de Rajashekar Madapathi, Berlin.",
    ogAlt: "Rajashekar Madapathi, portfolio produit",
  },
  nav: {
    home: "Accueil",
    work: "Projets",
    about: "À propos",
    contact: "Contact",
    cv: "CV",
    menu: "Menu",
    close: "Fermer",
    language: "Langue",
    skipToContent: "Aller au contenu",
    elsewhere: "Ailleurs",
  },
  common: {
    availability: "Ouvert aux postes produit",
    location: "Berlin, Allemagne",
    email: "E-mail",
    linkedin: "LinkedIn",
    downloadCv: "Télécharger le CV",
    readCase: "Lire l'étude de cas",
    allWork: "Tous les projets",
    nextCase: "Cas suivant",
    prevCase: "Cas précédent",
    backToWork: "Retour aux projets",
    onRequest: "Démonstration disponible sur demande",
    role: "Rôle",
    context: "Contexte",
    status: "Statut",
    period: "Période",
    stack: "Technologies",
    outcomeLabels: {
      measured: "Mesuré",
      target: "Objectif, pas encore mesuré",
      qualitative: "Qualitatif",
      open: "Toujours ouvert",
    },
    decisionTable: {
      decision: "Décision",
      why: "Raisonnement",
      tradeoff: "Compromis accepté",
    },
    confidentialityTitle: "Note sur la confidentialité",
    confidentialityBody:
      "Ce travail a été réalisé dans un cadre professionnel. Le code source interne, les identifiants, les données fournisseurs, les adresses internes et les noms de collègues sont délibérément absents. Chaque interface présentée sur ce site est redessinée de zéro avec des données inventées afin d'illustrer la décision produit, jamais une capture d'un système en production.",
    illustrative:
      "Reconstitution illustrative. Données inventées, dessinées pour ce site.",
  },

  home: {
    eyebrow: "Berlin, Allemagne · Ouvert aux postes produit",
    headline: ["J'écris la", "spécification,", "puis je construis", "le produit."],
    lede:
      "Mon intitulé de poste est spécialiste pièces détachées. Dans les faits, j'ai rédigé le document d'exigences produit d'Atlas, un système d'exploitation de 18 modules pour ateliers de vélos électriques, puis j'ai construit et mis en production son premier module. Mon travail commence presque toujours dans un atelier, face à un problème que personne n'a encore écrit.",
    ctaPrimary: "Voir les projets",
    ctaSecondary: "Télécharger le CV",
    quickFacts: [
      { value: "18", label: "Spécifications de modules rédigées comme propriétaire du document" },
      { value: "1", label: "Construit et mis en production" },
      { value: "3", label: "Surfaces produit sur une même couche d'identité vélo" },
      { value: "150+", label: "Portails fournisseurs européens dans mon périmètre quotidien" },
    ],
    patternTitle: "Ma façon de travailler",
    patternLede:
      "La même boucle, répétée, le plus souvent sans qu'on me le demande et le plus souvent seul. C'est la part du travail produit pour laquelle j'ai déjà des preuves.",
    pattern: [
      {
        step: "01",
        title: "Se tenir dans le problème",
        text: "Je fais moi-même le travail opérationnel, donc la découverte n'est pas un sprint de recherche. Je sais déjà quelle étape fait mal, et à qui.",
      },
      {
        step: "02",
        title: "Écrire avant de construire",
        text: "Une spécification existe pour que l'ordre des choses soit discutable. Dix-huit spécifications de modules et une feuille de route par phases ont précédé la première ligne d'Atlas.",
      },
      {
        step: "03",
        title: "Cadrer dur, y compris ce qu'on ne construit pas",
        text: "Classer l'OCR dernier dans une matrice pondérée et déconseiller sa mise en œuvre valait mieux que de le livrer.",
      },
      {
        step: "04",
        title: "Livrer, puis continuer à corriger",
        text: "Un rapport pour la direction a traversé plus de neuf cycles hebdomadaires de publication, sur retour direct. Livrer une fois n'équivaut pas à être utile.",
      },
    ],
    workTitle: "Projets sélectionnés",
    workLede:
      "Cinq cas, choisis pour ce qu'ils démontrent plutôt que pour leur couverture. Trois sont des étapes d'une même thèse produit, un est une décision de recherche, un est le petit outil dont l'adoption est la mieux documentée.",
    capabilitiesTitle: "Ce que j'apporte",
    capabilitiesLede:
      "Listé uniquement là où un livrable existe. Rien ici n'est de l'outillage souhaité.",
    capabilities: [
      {
        group: "Produit",
        items: [
          "Rédaction de PRD et de spécifications de modules",
          "Découverte du problème depuis l'intérieur des opérations",
          "Cadrage par phases et retrait délibéré de périmètre",
          "Conception de personas et de parcours",
          "Matrices de décision pondérées et compromis documentés",
          "Documentation et présentations pour les parties prenantes",
        ],
      },
      {
        group: "Ingénierie",
        items: [
          "React 19, TypeScript, Vite, Tailwind",
          "TanStack Router et Query",
          "NestJS et Node.js",
          "Google Apps Script en production",
          "Pipelines Puppeteer et Chrome headless",
          "Vercel serverless, Git, Turborepo",
        ],
      },
      {
        group: "Données et IA",
        items: [
          "BigQuery, Metabase, SQL",
          "Intégration d'API authentifiée par session et interrogation asynchrone",
          "Conception d'agents IA avec score de confiance et règles anti-fabrication",
          "Recherche en langage naturel par LLM sur stock en temps réel",
          "Modélisation des points de commande, classification ABC et Syntetos-Boylan",
          "Savoir où ne pas appliquer un modèle",
        ],
      },
    ],
    shippedTitle: "Également livré",
    shippedLede:
      "Systèmes internes plus modestes, chacun résolvant un problème opérationnel précis. Ils répètent le même schéma, d'où leur place ici plutôt que dans cinq études de cas de plus.",
    closingTitle: "Je cherche la structure sans laquelle j'ai travaillé jusqu'ici.",
    closingText:
      "J'ai mené découverte, spécification, construction et itération seul, en parallèle d'un poste opérationnel à temps plein. Ce que je n'ai pas fait, c'est le faire au sein d'une organisation produit constituée. C'est précisément l'écart que je cherche à combler.",
  },

  work: {
    title: "Projets",
    lede:
      "Cinq études de cas. Chacune précise ce que j'ai personnellement fait, quelles décisions j'ai prises, et quels résultats sont mesurés plutôt que visés.",
    shippedTitle: "Également livré",
    shippedLede:
      "Systèmes internes traitant chacun un problème opérationnel. Format court, car le schéma est déjà établi plus haut.",
  },

  about: {
    title: "À propos",
    lede:
      "Spécialiste des opérations qui n'a cessé de trouver des réponses de nature produit à des problèmes opérationnels, et qui a fini par en écrire aussi les spécifications.",
    bio: [
      "Je travaille chez le premier acteur européen du vélo électrique reconditionné, dans la fonction pièces détachées d'un site de reconditionnement. Le poste couvre l'approvisionnement sur plus de 150 portails fournisseurs européens, l'exactitude des stocks, le rapprochement des factures et le reporting hebdomadaire. C'est un rôle véritablement opérationnel, et je ne vais pas le présenter autrement.",
      "Ce qui mérite d'être raconté, c'est ce que j'en ai fait. J'étais chaque jour dans l'écart entre ce dont l'atelier avait besoin et ce que les systèmes pouvaient en dire, alors j'ai commencé à combler ces écarts moi-même. D'abord avec de petits outils, puis avec une file de demandes qui a remplacé le chat et l'e-mail, puis avec un document d'exigences produit formel pour un système d'exploitation d'atelier, et enfin en construisant le premier module de ce système et en le mettant en production.",
      "Auparavant, j'ai cofondé et dirigé le produit d'une jeune entreprise développant un espace de travail de conformité assisté par IA pour les obligations de reporting européennes. J'y ai mené des entretiens de découverte avec plus de quinze organisations et traduit des cadres réglementaires en parcours utilisateurs. Avant cela : analyse de gestion des effectifs à grande échelle en Inde, opérations de stock à Berlin, et un stage de delivery agile chez JPMorgan Chase.",
      "Le fil conducteur est constant. Ce qui m'attire, c'est le milieu peu glamour d'une opération, là où vivent les vraies contraintes, et je suis le plus satisfait quand je peux transformer ce que j'y apprends en quelque chose que les gens utilisent vraiment.",
    ],
    timelineTitle: "Parcours",
    gapsTitle: "Ce que je n'ai pas encore fait",
    gapsLede:
      "Dit clairement, parce qu'un recruteur le découvrira de toute façon au premier entretien, et parce que le savoir fait partie de l'argument.",
    gaps: [
      "Je n'ai pas travaillé au sein d'une organisation produit constituée : ni feuille de route ni cycle OKR à l'échelle de l'entreprise, ni équipe pluridisciplinaire autour de moi.",
      "L'essentiel de mon exécution a été solitaire. J'ai coordonné mécaniciens, achats, finance et direction, mais je n'ai pas dirigé d'équipe de delivery.",
      "Plusieurs de mes résultats sont des objectifs fixés face à un état des lieux documenté, pas des mesures effectuées après coup. Là où c'est le cas, ce site l'indique.",
      "Mon allemand est de niveau A2 et progresse. Je travaille aujourd'hui en anglais et j'apprends l'allemand professionnel.",
    ],
    educationTitle: "Formation",
    education: [
      {
        period: "2023 à 2024",
        title: "MBA, General Management",
        org: "SRH Hochschule Berlin, Allemagne",
      },
      {
        period: "2019 à 2021",
        title: "Bachelor of Commerce",
        org: "Gandhi Institute of Technology and Management, Visakhapatnam, Inde",
      },
    ],
    languagesTitle: "Langues",
    languages: [
      { name: "Anglais", level: "C1, toutes compétences" },
      { name: "Allemand", level: "A2, toutes compétences" },
      { name: "Télougou", level: "Langue maternelle" },
      { name: "Hindi", level: "Conversationnel" },
    ],
    authTitle: "Autorisation de travail",
    authBody:
      "Titre de séjour allemand avec droit de travail complet. Basé à Berlin, disponible en Allemagne et dans l'Union européenne.",
  },

  contact: {
    title: "Contact",
    lede:
      "Le plus rapide pour juger si cela correspond, c'est un échange. Je réponds à tout.",
    emailLabel: "E-mail",
    linkedinLabel: "LinkedIn",
    cvLabel: "Curriculum vitae",
    cvNote: "PDF, deux pages de fond plus les références.",
    locationLabel: "Basé à",
    locationValue: "Berlin, Allemagne, disponible dans toute l'Union européenne",
    lookingTitle: "Ce que je cherche",
    lookingLede:
      "Avant tout des postes produit où la découverte se fait au plus près de l'opération. Mobilité, logistique, industrie et produits proches du matériel : c'est là que ma connaissance du domaine compte le plus.",
    looking: [
      "Product Manager, Associate ou Junior Product Manager",
      "Product Owner, Digital Product Manager",
      "Product Operations",
      "AI Product et postes produit techniques",
    ],
    responseNote:
      "Je peux présenter en direct, lors d'un entretien, les systèmes internes décrits sur ce site. Ils ne sont pas publiés ici, pour les raisons exposées dans chaque étude de cas.",
  },

  notFound: {
    title: "Cette page n'existe pas",
    body: "Le lien est rompu ou la page a été déplacée. Les projets sont toujours là.",
    cta: "Voir les projets",
  },

  timeline: [
    {
      period: "Fév. 2026 à aujourd'hui",
      role: "Spécialiste pièces détachées",
      key: "upway",
      org: "Upway Germany GmbH",
      place: "Site de reconditionnement de Stuttgart, Allemagne",
      lines: [
        "Recruté sur un poste opérationnel pièces détachées, élargi jusqu'à la responsabilité produit de la pile logicielle de l'atelier.",
        "Rédaction du PRD Atlas et des 18 spécifications de modules comme propriétaire du document, puis construction et mise en production du premier module.",
        "Responsable du sourcing, des achats et de la gestion des accès fournisseurs sur plus de 150 portails européens, ainsi que de l'exactitude des stocks et du rapprochement fournisseurs.",
      ],
    },
    {
      period: "Sept. 2024 à aujourd'hui",
      role: "Product Manager et cofondateur",
      key: "cosvyn",
      org: "Cosvyn",
      place: "Berlin, Allemagne (à distance)",
      lines: [
        "Jeune entreprise développant un espace de travail agentique de conformité ESG pour les obligations de reporting européennes.",
        "Entretiens de découverte avec plus de 15 organisations, traduits en user stories, epics et spécifications priorisées.",
        "Cartographie des cadres CSRD, ESRS et GRI sur les processus métier et les parcours utilisateurs.",
      ],
    },
    {
      period: "2023 à 2024",
      role: "Étudiant salarié, Inventory Associate",
      key: "eisenwolf",
      org: "Eisenwolf",
      place: "Berlin, Allemagne",
      lines: [
        "Gestion complète des stocks sur l'entrepôt, la logistique Amazon et les canaux e-commerce.",
        "Amélioration de l'efficacité de préparation par un étiquetage systématique et un contrôle qualité.",
      ],
    },
    {
      period: "Août à déc. 2023",
      role: "Project Manager, stage",
      key: "jpmorganchase",
      org: "JPMorgan Chase & Co.",
      place: "Berlin, Allemagne",
      lines: [
        "Delivery agile avec Jira, Trello et Slack ; rédaction et priorisation de huit user stories avec estimation d'effort.",
        "Animation des points quotidiens, des revues de sprint et des rétrospectives.",
      ],
    },
    {
      period: "2021 à 2023",
      role: "Senior Workforce Management Analyst",
      key: "techmahindra",
      org: "Tech Mahindra",
      place: "Hyderabad, Inde",
      lines: [
        "Tableaux de bord en temps réel et reporting hebdomadaire sur plus de 15 indicateurs pour la direction des opérations.",
        "Identification des goulets d'étranglement ; contribution à une amélioration de 12% du respect des niveaux de service.",
      ],
    },
    {
      period: "2017 à 2021",
      role: "Administrateur systèmes",
      key: "anoos",
      org: "Anoo's Skin, Hair and Weight Loss Clinic",
      place: "Hyderabad, Inde",
      lines: [
        "Maintenance de l'infrastructure informatique, de la sécurité et du support sur les opérations cliniques ; formation du personnel aux nouveaux systèmes.",
      ],
    },
  ],

  shipped: [
    {
      name: "Agent IA de sourcing de pièces",
      problem:
        "Les mécaniciens cherchant des pièces dans des catalogues fournisseurs européens fragmentés n'avaient aucun moyen de recherche rapide, et un assistant naïf aurait inventé des références avec assurance.",
      decision:
        "Des niveaux de confiance gradués, vérifié, partiel, non vérifié, plutôt qu'une réponse binaire, afin que l'incertitude reste visible pour le mécanicien au lieu de se cacher derrière une formulation fluide.",
      metrics: ["Google Gemini", "Règles anti-fabrication", "Recherche sourcée"],
    },
    {
      name: "Parts Assistant",
      problem:
        "Trouver une pièce, son étagère et son point de commande imposait de parcourir les rayons ou d'interroger des tableurs.",
      decision:
        "Recherche en langage naturel sur le stock réel plutôt qu'une arborescence de références, parce que les mécaniciens décrivent les pièces comme ils en parlent.",
      metrics: ["7 833 pièces", "105 à recommander", "Synchronisation Metabase"],
    },
    {
      name: "Tableau de parc et tableau de préparation",
      problem:
        "Localiser un vélo vendu obligeait à parcourir les allées, et les vélos sortant du studio photo étaient garés là où il restait de la place.",
      decision:
        "Source basculée vers une vue analytique curatée après avoir constaté que la table brute contenait un instantané d'entrée périmé : le choix de la source de données était toute la solution.",
      metrics: ["Plus de 2 000 vélos", "Rafraîchissement toutes les 30 secondes", "Affichage kiosque"],
    },
    {
      name: "Pipeline de reporting pour la direction",
      problem:
        "La direction lisait le risque atelier dans un suivi brut et non formaté.",
      decision:
        "Regroupement par quatre zones opérationnelles plutôt que par statut, parce que la direction doit agir sur les données et non les classer. Les totaux devaient correspondre exactement au nombre de lignes.",
      metrics: ["Plus de 9 cycles hebdomadaires", "HTML vers PDF", "Chrome headless"],
    },
    {
      name: "Responsabilisation sur l'outillage",
      problem:
        "Les outils quittaient l'établi sans référentiel de dotation ni données pour justifier un budget de remplacement.",
      decision:
        "Une dotation de référence avec un seuil critique unique, pour que le rapport réponde à une question au lieu de présenter un tableau de bord.",
      metrics: ["18 mécaniciens", "Dotation de 104 outils", "Relances automatiques"],
    },
    {
      name: "Schéma d'adressage de l'entrepôt",
      problem:
        "Les emplacements étaient décrits oralement, si bien qu'aucun système ne pouvait déterminer où se trouvait quoi que ce soit.",
      decision:
        "Une convention ligne, rack et étagère sur un entrepôt de 18 lignes et deux ateliers, accompagnée d'un outil d'adoption : une convention ne vaut rien si personne ne l'utilise.",
      metrics: ["Entrepôt de 18 lignes", "Deux ateliers", "Outil d'adoption"],
    },
    {
      name: "Modèle de prévision de la demande",
      problem:
        "Les décisions de réapprovisionnement se prenaient au ressenti, au risque de ruptures et de capital immobilisé.",
      decision:
        "Classification ABC combinée à la catégorisation de Syntetos-Boylan, parce qu'une demande intermittente met en échec toute méthode de prévision unique.",
      metrics: ["235 références actives", "Points de commande en revue continue", "Délais réels"],
    },
    {
      name: "Analyse de couverture fournisseurs",
      problem:
        "Le périmètre d'intégration d'une plateforme d'achats dépendait du nombre de fournisseurs réellement atteints par un standard commun.",
      decision:
        "Mesurer avant d'architecturer. Une couverture d'environ 22% signifiait que la conception ne pouvait pas reposer sur le standard, mais le traiter comme un canal parmi d'autres.",
      metrics: ["162 fournisseurs évalués", "Environ 22% atteignables", "Périmètre d'intégration fixé"],
    },
  ],

  cases: [
    // ------------------------------------------------------------------ 01
    {
      slug: "atlas-diagnostic-hub",
      index: "01",
      eyebrow: "Atlas · Étape un · Interne",
      title: "Atlas Diagnostic Hub",
      subtitle:
        "Spécifié comme un système d'exploitation de dix-huit modules pour l'atelier. Livré comme le seul module dont tous les autres dépendent.",
      status: "En production",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Propriétaire du document, architecte, développeur unique",
      visual: "atlas",
      visualCaption:
        "Le cycle de diagnostic : l'identité est résolue en premier, le système de motorisation est détecté à partir du vrai enregistrement du vélo, et le rapport est classé sur cette identité.",
      facts: [
        { value: "18", label: "Spécifications de modules rédigées" },
        { value: "7", label: "Phases de feuille de route" },
        { value: "6", label: "Systèmes de motorisation dans le cycle" },
        { value: "1", label: "Module construit, livré et en production" },
      ],
      sections: [
        {
          id: "context",
          label: "Contexte",
          blocks: [
            {
              kind: "p",
              text: "Un atelier de reconditionnement traite un volume important de vélos électriques d'occasion, et chacun arrive sans historique fiable. La journée d'un mécanicien se répartit entre des outils de diagnostic constructeur, un système d'entrepôt, des tableurs et le chat. Aucun de ces éléments ne connaît les autres, et aucun n'est rattaché au vélo précis posé sur le pied d'atelier.",
            },
            {
              kind: "p",
              text: "Je n'ai pas été recruté pour régler cela. J'ai été recruté pour approvisionner en pièces détachées, ce qui signifiait passer mes journées en aval des conséquences : des pièces commandées pour un vélo dont personne n'avait enregistré la configuration.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problème",
          blocks: [
            {
              kind: "p",
              text: "Les diagnostics avaient bien lieu, mais n'étaient pas rattachés à l'identité du vélo. Chaque système de motorisation, Bosch, Shimano, Yamaha, Specialized, TQ, FIT, arrive avec son propre outil de bureau, son propre rituel d'installation et de connexion. Le mécanicien lançait le bon outil, lisait le résultat, réparait le vélo, et la trace de ce que l'outil avait dit restait sur l'ordinateur portable qui se trouvait là.",
            },
            {
              kind: "p",
              text: "La personne suivante repartait donc de zéro. Multipliez cela à l'échelle d'une chaîne de reconditionnement et vous obtenez un atelier incapable de répondre à des questions élémentaires sur son propre débit et sa propre qualité.",
            },
          ],
        },
        {
          id: "users",
          label: "Utilisateurs",
          blocks: [
            {
              kind: "list",
              items: [
                "Les mécaniciens, utilisateurs principaux, devant un vélo précis et sans intérêt pour le logiciel en soi.",
                "Les responsables d'atelier, qui doivent connaître l'état de la chaîne sans la parcourir.",
                "Les achats, ma propre fonction, situés en aval de chaque décision de diagnostic.",
                "La direction des opérations, pour qui débit et qualité doivent être mesurables plutôt qu'anecdotiques.",
              ],
            },
          ],
        },
        {
          id: "discovery",
          label: "Découverte",
          blocks: [
            {
              kind: "p",
              text: "La découverte a ici relevé de l'observation participante plutôt que d'un sprint de recherche, et je tiens à le préciser car c'est à la fois la force et la limite de ce cas. J'étais chaque jour dans l'opération, personne n'avait besoin de me dire où ça frottait. Ce que je devais faire, c'était réconcilier deux images : ce que faisait réellement le terrain, étape par étape, et ce que la couche analytique de l'entreprise savait déjà de chaque vélo.",
            },
            {
              kind: "p",
              text: "Cette réconciliation a produit le constat central. Les données permettant d'identifier correctement un vélo existaient déjà. Elles étaient simplement inaccessibles depuis l'endroit où le travail se fait.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Réflexion produit",
          blocks: [
            {
              kind: "p",
              text: "Quatre décisions ont façonné le produit plus que tout le reste, et chacune a eu un coût.",
            },
            {
              kind: "decisions",
              rows: [
                {
                  decision: "Spécifier dix-huit modules, puis en livrer exactement un.",
                  why: "Un système d'exploitation présenté comme une livraison unique ne se construit pas. Écrire le périmètre complet a rendu l'ordonnancement discutable ; livrer d'abord le module de diagnostic a rendu l'argument crédible, car c'est le module dont tous les autres dépendent pour l'identité et le reporting.",
                  tradeoff:
                    "Lue sans le module livré, une spécification de dix-huit modules ressemble à un excès de périmètre.",
                },
                {
                  decision:
                    "Résoudre l'identité du vélo depuis la couche analytique existante plutôt que depuis une nouvelle base.",
                  why: "L'organisation détenait déjà la vérité sur chaque vélo. Une table de vélos parallèle aurait commencé à s'en écarter dès le premier jour, et réconcilier cet écart plus tard est un problème bien pire que celui qu'on résout.",
                  tradeoff:
                    "Le produit hérite de la latence et du rythme de rafraîchissement d'une couche analytique jamais conçue pour des consultations interactives.",
                },
                {
                  decision:
                    "Modéliser l'outil constructeur comme un cycle de vie, pas comme un bouton de lancement.",
                  why: "Détecter, installer, connecter, exécuter, classer. Les défaillances vivent dans les interstices entre ces étapes, et un mécanicien doit savoir laquelle a échoué pour pouvoir agir. Un bouton unique qui marche ou ne marche pas est inutilisable en atelier.",
                  tradeoff:
                    "Nettement plus d'états à concevoir, à construire et à tester qu'un simple lanceur.",
                },
                {
                  decision:
                    "Placer le pilotage matériel dans un agent natif distinct, pas dans le navigateur.",
                  why: "Un navigateur ne peut pas piloter des outils de bureau constructeur. Prétendre le contraire aurait imposé un compromis au cœur de l'architecture, uniquement pour préserver un récit à livrable unique que personne n'avait demandé.",
                  tradeoff:
                    "Un second livrable, une dépendance à Windows, et un chemin plus lent vers une expérience complète.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Solution",
          blocks: [
            {
              kind: "p",
              text: "Un mécanicien saisit un identifiant de vélo. Atlas résout le vélo réel depuis la couche de données de l'entreprise, détecte le système de motorisation utilisé et déroule le cycle de l'outil constructeur correspondant : installation si nécessaire, connexion, exécution, puis classement du rapport obtenu sur l'identité de ce vélo.",
            },
            {
              kind: "p",
              text: "L'essentiel tient à la dernière étape. La valeur n'est pas dans le diagnostic ; l'atelier en faisait déjà. La valeur, c'est que le diagnostic appartient désormais au vélo, et que la personne suivante en hérite.",
            },
          ],
        },
        {
          id: "role",
          label: "Mon rôle",
          blocks: [
            {
              kind: "p",
              text: "J'ai rédigé le document d'exigences produit et les dix-huit spécifications de modules en tant que propriétaire du document désigné. J'ai conçu les frontières entre modules et l'ordre des phases. J'ai ensuite construit et livré le premier module, l'interface React et l'API NestJS des vélos et des rapports, et je développe actuellement l'agent Windows en .NET chargé du pilotage matériel.",
            },
            {
              kind: "note",
              text: "Pour être précis sur ce qui est livré : l'interface et l'API sont en production. L'agent Windows est en cours de développement et n'est pas en production. Je préfère le dire ici plutôt que d'être corrigé en entretien.",
            },
            {
              kind: "p",
              text: "Il n'y avait ni équipe produit, ni designer, ni second développeur. C'est la forme honnête de la chose, et c'est à la fois pourquoi ce cas est inhabituel et pourquoi je souhaite que mon prochain poste comporte ces personnes.",
            },
          ],
        },
        {
          id: "execution",
          label: "Exécution",
          blocks: [
            {
              kind: "p",
              text: "Le problème technique le plus difficile n'était pas l'interface. C'était d'amener une couche analytique à se comporter correctement comme une consultation interactive : accès authentifié par session et interrogation asynchrone pour absorber la latence sans laisser le mécanicien fixer un indicateur de chargement sans explication.",
            },
            {
              kind: "p",
              text: "Le problème produit le plus difficile était de résister au module deux. Chaque conversation sur le hub de diagnostic faisait surgir une chose adjacente à construire ensuite, et la spécification existait précisément pour que ces conversations se terminent par un numéro de phase plutôt que par une nouvelle branche.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Résultat",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Le module un est construit, livré et utilisé. Les dix-huit spécifications et la feuille de route en sept phases existent comme document de référence du programme.",
                },
                {
                  kind: "measured",
                  text: "La même couche d'identité vélo soutient désormais deux autres surfaces : un prototype d'achats B2B et une boutique grand public.",
                },
                {
                  kind: "target",
                  text: "Temps entre l'arrivée du vélo sur le pied d'atelier et le rapport de diagnostic classé. J'ai conçu pour cet objectif ; je ne l'ai pas encore instrumenté.",
                },
                {
                  kind: "open",
                  text: "Taux de capture des diagnostics sur l'ensemble de la chaîne. C'est le chiffre qui validerait la thèse, et c'est la première mesure que je construirais.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Enseignements",
          blocks: [
            {
              kind: "list",
              items: [
                "Écrire toute la spécification et n'en livrer qu'une fraction n'est pas contradictoire. Le rôle du document est de rendre l'ordonnancement discutable ; le rôle du module est de prouver que cet ordre commence quelque part de réel.",
                "Construire ce que j'avais spécifié a changé ma façon de spécifier. J'écris désormais bien moins d'ambiguïté, parce que c'est moi qui dois la lever à deux heures du matin.",
                "J'aurais dû instrumenter le premier module en même temps que je le construisais. Livrer sans mesure a obligé à défendre la phase deux par le raisonnement plutôt que par les données.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Prochaine itération",
          blocks: [
            {
              kind: "list",
              items: [
                "Terminer et livrer l'agent Windows, pour boucler la boucle entre l'interface et le matériel.",
                "Instrumenter le taux de capture et le temps jusqu'au rapport avant de construire autre chose.",
                "N'engager le module deux qu'une fois ces données disponibles, et accepter qu'elles modifient l'ordre des phases.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Interface", items: ["React 19", "TypeScript", "Vite", "Tailwind", "TanStack Router et Query"] },
        { group: "Services", items: ["NestJS", "Node.js", "Agent Windows .NET 8 (en cours)"] },
        { group: "Données", items: ["BigQuery", "Metabase", "SQL", "Interrogation asynchrone sur accès authentifié par session"] },
      ],
    },

    // ------------------------------------------------------------------ 02
    {
      slug: "frame-number-identity",
      index: "02",
      eyebrow: "Recherche · Jugement produit",
      title: "Identité par numéro de cadre et passeport batterie",
      subtitle:
        "Une enquête de quinze mille mots qui a requalifié un problème de qualité de données en risque de conformité, et qui a déconseillé la solution évidente.",
      status: "Enquête remise",
      statusTone: "research",
      org: "Upway Germany GmbH · initiative personnelle",
      period: "2026",
      role: "Auteur et enquêteur unique",
      visual: "identity",
      visualCaption:
        "Cinq options graduées évaluées selon des critères pondérés. L'option de lecture automatisée arrive dernière, et la recommandation a suivi le score plutôt que la mode.",
      facts: [
        { value: "~15 000", label: "Mots d'enquête structurée" },
        { value: "5", label: "Options évaluées dans une matrice pondérée" },
        { value: "103/175", label: "Score de l'option OCR, dernière du classement" },
        { value: "Fév. 2027", label: "Obligation du passeport batterie européen" },
      ],
      sections: [
        {
          id: "context",
          label: "Contexte",
          blocks: [
            {
              kind: "p",
              text: "Le numéro de cadre est ce qui identifie un vélo dans le monde : registres de vol, garantie, rappels, et bientôt documentation réglementée des batteries. Dans une activité de reconditionnement, il est saisi à la main, par une personne, à la réception, sous pression de temps.",
            },
            {
              kind: "p",
              text: "Personne ne m'a demandé de m'y intéresser. J'étais en dehors de l'équipe responsable. Je m'y suis intéressé parce que je croisais sans cesse les symptômes en aval, côté achats, et que je voulais en comprendre la cause.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problème",
          blocks: [
            {
              kind: "p",
              text: "Le cadrage dont j'ai hérité posait qu'un numéro de cadre inexact est une inefficacité opérationnelle. L'argument central de l'enquête est que ce cadrage est faux, et dangereusement faux.",
            },
            {
              kind: "p",
              text: "Une erreur de transcription ne fait pas échouer une vérification au registre des vols. Elle la fait passer silencieusement. Le système indique qu'une vérification a eu lieu ; ce qui a réellement eu lieu, c'est la consultation d'un numéro qui n'appartient à aucun vélo, ou pire, à un autre. Le résultat est une trace mensongère d'un contrôle qui n'a jamais réellement eu lieu, et les traces mensongères relèvent d'une autre catégorie de risque que les processus lents.",
            },
            {
              kind: "p",
              text: "Et il y a une échéance. L'obligation européenne de passeport batterie pour les moyens de transport légers entre en vigueur en février 2027, et elle présuppose un lien durable et correct entre une unité physique et sa documentation.",
            },
          ],
        },
        {
          id: "users",
          label: "Utilisateurs et parties prenantes",
          blocks: [
            {
              kind: "list",
              items: [
                "Le personnel de réception, qui saisit le numéro sous pression et n'a aujourd'hui aucun moyen légitime de dire « je n'arrive pas à le lire ».",
                "L'équipe de la plateforme atelier, propriétaire du champ et des règles de validation.",
                "Le juridique et la conformité, qui héritent du risque sans avoir été associés à la discussion initiale.",
                "Les clients, dont la documentation de propriété dépend de l'exactitude du numéro.",
              ],
            },
          ],
        },
        {
          id: "discovery",
          label: "Découverte",
          blocks: [
            {
              kind: "p",
              text: "J'ai recherché comment les numéros de série sont réellement construits chez les marques traitées par l'activité, plusieurs grands groupes constructeurs, chacun avec son format, sa position et son jeu de caractères, afin de déterminer si une validation de format pouvait même s'exprimer sous forme de règles.",
            },
            {
              kind: "p",
              text: "J'ai évalué le standard de données fournisseurs en usage et établi qu'il n'offre aucune validation du numéro de cadre, ce qui a écarté la réponse la plus commode.",
            },
            {
              kind: "p",
              text: "J'ai enfin cherché une seconde saisie indépendante du même numéro ailleurs dans l'entreprise. Il en existe une plausible dans l'enregistrement d'acquisition : un numéro saisi à un autre moment, par une autre personne, dans un autre but. C'est la définition d'un signal indépendant, et il existe peut-être déjà à coût de développement nul. J'ai signalé sa vérification comme l'inconnue la plus précieuse.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Réflexion produit",
          blocks: [
            {
              kind: "p",
              text: "Ce cas figure ici pour ce qu'il déconseille. Cinq options graduées ont été évaluées selon des critères pondérés ; la lecture automatisée est arrivée dernière.",
            },
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "Déconseiller la reconnaissance optique de caractères comme mécanisme de saisie principal.",
                  why: "Deux raisons, et la seconde pèse plus lourd. D'abord, l'essentiel de la valeur qu'on attend de l'OCR vient en réalité d'avoir stocké la photographie, pas de l'avoir lue, et la photographie peut être stockée dès aujourd'hui. Ensuite, montrer à un opérateur une lecture automatisée avant qu'il ne valide la sienne détruit l'indépendance qui donne son sens à une vérification à deux signaux. Un second signal ancré n'est pas un second signal.",
                  tradeoff:
                    "Refuser la solution visiblement moderne, dans un environnement où « nous avons ajouté de l'IA » se dit plus facilement que « nous l'avons évaluée et elle a perdu ».",
                },
                {
                  decision:
                    "Modéliser le numéro de cadre comme un attribut vérifié d'une entité d'identité vélo, pas comme une clé primaire.",
                  why: "Il n'existe aucun standard universel de numéro de série, des doublons légitimes existent entre marques, et aucune base de résolution inter-constructeurs ne permet d'arbitrer. Tout schéma présupposant l'unicité finira par se tromper sur un vélo réel, et résoudra ce conflit de façon destructrice.",
                  tradeoff:
                    "Un modèle de données plus complexe qu'un champ texte à contrainte d'unicité, et une conversation plus difficile avec quiconque souhaite une clé simple.",
                },
                {
                  decision:
                    "Photographier l'emplacement du numéro de cadre à la réception, l'intervention unique la plus utile.",
                  why: "Elle est peu coûteuse, disponible immédiatement et, surtout, conserve toute sa valeur même si aucune automatisation n'est jamais construite par-dessus. Elle transforme une erreur irrécupérable en erreur récupérable.",
                  tradeoff:
                    "Une étape supplémentaire dans une réception déjà sous pression de temps.",
                },
                {
                  decision:
                    "Introduire un statut légitime « illisible » assorti d'un circuit d'escalade.",
                  why: "Là où un système exige une valeur, une personne pressée en fournira une. Un champ obligatoire produit de la fiction puis la blanchit en données. Faire de « illisible » un résultat valide, visible et aiguillé, c'est ce qui garde le jeu de données honnête.",
                  tradeoff:
                    "Une file visible de vélos non résolus, moins flatteuse sur un tableau de bord qu'un champ silencieusement complet.",
                },
              ],
            },
            {
              kind: "note",
              text: "Le document liste également dix choses à ne pas encore construire, parmi lesquelles la validation bloquante, les bibliothèques de formats par marque sur tout le parc, les contraintes d'unicité et la déduction automatique du modèle à partir du numéro. La liste des « pas encore » a pris plus de temps à écrire que les recommandations.",
            },
          ],
        },
        {
          id: "solution",
          label: "Recommandation",
          blocks: [
            {
              kind: "p",
              text: "Capturer la photographie dès maintenant. Rapprocher de la saisie indépendante existante si sa présence est confirmée. Construire un modèle de confiance multi-signaux plutôt qu'un indicateur binaire valide ou invalide. Faire de « illisible » une vraie réponse. Placer toute automatisation derrière une expérimentation avec des seuils de réussite fixés à l'avance, et traiter l'échéance réglementaire comme la contrainte qu'elle est.",
            },
          ],
        },
        {
          id: "role",
          label: "Mon rôle",
          blocks: [
            {
              kind: "p",
              text: "Auteur et enquêteur unique. À mon initiative, sans demande, et en dehors de ma fiche de poste. J'ai mené la recherche sur les formats par marque, l'évaluation du standard, l'argumentaire de modélisation des données, la matrice de décision pondérée, la feuille de route par phases et la conception de l'expérimentation avec ses seuils explicites.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Résultat",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "L'enquête est achevée et remise : un document structuré avec matrice de décision, feuille de route de vérification par phases et conception d'expérimentation.",
                },
                {
                  kind: "qualitative",
                  text: "Elle a changé le cadrage du problème, d'une plainte d'efficacité vers un risque de conformité documenté et daté.",
                },
                {
                  kind: "open",
                  text: "Je ne peux pas en revendiquer un résultat de feuille de route. Ce que ce cas offre, c'est le raisonnement, pas le résultat, et je préfère le présenter ainsi plutôt que de le surévaluer.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Enseignements",
          blocks: [
            {
              kind: "list",
              items: [
                "Recadrer un problème vaut souvent mieux que résoudre la version qu'on vous a confiée. Le cadrage par l'efficacité n'avait aucune urgence ; le cadrage par la conformité a une date.",
                "Le résultat le plus utile d'une enquête peut être un non bien argumenté. Classer dernière l'option séduisante, par écrit, avec un score, fait partie de ce qu'une personne produit doit savoir faire.",
                "Une recommandation qui ne produit aucune décision est un travail inachevé. La prochaine fois, je fixerais l'instance et la date de décision avant d'écrire quinze mille mots.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Prochaine itération",
          blocks: [
            {
              kind: "list",
              items: [
                "Vérifier la seconde saisie indépendante. C'est le gain le moins coûteux possible et il reste inconnu.",
                "Mener le changement « photo à la réception » comme une expérimentation cadrée, avec les seuils déjà conçus.",
                "Réexaminer la lecture automatisée seulement une fois qu'un corpus de photographies permettra de l'évaluer : le score change quand les données d'entrée changent.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Méthode", items: ["Matrice de décision pondérée", "Feuille de route par phases", "Conception d'expérimentation avec seuils"] },
        { group: "Recherche", items: ["Analyse des formats de numéros de série", "Conception de validation par expressions régulières", "Évaluation d'un standard tiers"] },
        { group: "Domaine", items: ["Réglementation passeport batterie européen", "Mécanique des registres de vol", "Modélisation des données d'identité"] },
      ],
    },

    // ------------------------------------------------------------------ 03
    {
      slug: "atlas-procurement-network",
      index: "03",
      eyebrow: "Atlas · Étape deux · B2B",
      title: "Atlas Procurement Network",
      subtitle:
        "Une couche d'achats au-dessus de plus de 150 portails fournisseurs européens fragmentés, validée par un prototype de dix-sept écrans avant la moindre ligne de code de production.",
      status: "Spécifié et prototypé",
      statusTone: "prototype",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Auteur de la spécification, concepteur du prototype",
      visual: "procurement",
      visualCaption:
        "Cinq personas le long d'un même cycle de commande. Chaque échange fournisseur se rattache à sa commande, son vélo, son expédition et sa facture.",
      facts: [
        { value: "150+", label: "Portails fournisseurs européens fragmentés" },
        { value: "17", label: "Écrans dans le prototype interactif" },
        { value: "5", label: "Personas ayant servi à concevoir le parcours" },
        { value: "~18 min", label: "Pour identifier une pièce, état des lieux documenté" },
      ],
      sections: [
        {
          id: "context",
          label: "Contexte",
          blocks: [
            {
              kind: "p",
              text: "Approvisionner une pièce pour un vélo électrique européen suppose de passer par le portail professionnel du constructeur. Les constructeurs sont très nombreux, chaque portail est distinct, et les accès sont accordés par marque et par pays. C'est mon travail réel : l'état des lieux décrit ci-dessous n'est pas un artefact de recherche, c'est ma journée de travail mise par écrit.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problème",
          blocks: [
            {
              kind: "p",
              text: "Un identifiant par marque et par pays, sans session partagée. Une dizaine d'onglets ouverts en parallèle pour une seule recherche. Environ dix-huit minutes pour identifier une pièce, et un taux d'erreur de pièce d'environ seize pour cent.",
            },
            {
              kind: "p",
              text: "La dimension régionale est celle qu'on oublie. Un identifiant délivré dans un pays renvoie le stock et le catalogue de ce pays. Un vélo vendu en Allemagne ne devrait pas s'approvisionner par accident dans l'entrepôt d'un pays voisin, et le portail ne vous en empêchera pas : il ignore sur quoi vous travaillez.",
            },
            {
              kind: "note",
              text: "Ces deux chiffres sont des mesures documentées de l'état des lieux issues du travail d'exigences, et non les résultats d'une correction. Les objectifs fixés face à eux figurent sous « Résultat », étiquetés comme objectifs.",
            },
          ],
        },
        {
          id: "users",
          label: "Utilisateurs",
          blocks: [
            {
              kind: "p",
              text: "La découverte la plus utile de tout ce travail portait sur qui n'est pas l'utilisateur.",
            },
            {
              kind: "p",
              text: "Les mécaniciens ne commandent pas de pièces. Ils en font la demande. Les achats de ce site précis valident la compatibilité et passent la commande sur le portail régional, car les accès sont détenus par site et portent des conditions commerciales. Un produit conçu autour de « le mécanicien achète la pièce » aurait été rejeté au premier contact avec l'opération, et c'est pourtant la conception évidente quand on n'a jamais mis les pieds dans le bâtiment.",
            },
            {
              kind: "list",
              items: [
                "Mécanicien : formule une demande rattachée à un vélo et doit savoir qu'elle a été reçue.",
                "Achats du site : valide, source, commande, porte la relation fournisseur.",
                "Finance : rapproche commandes et factures et relance ce qui ne concorde pas.",
                "Responsable d'atelier : doit savoir ce qui bloque quel vélo.",
                "Administrateur : gère les accès aux portails et les données fournisseurs.",
              ],
            },
          ],
        },
        {
          id: "discovery",
          label: "Découverte",
          blocks: [
            {
              kind: "p",
              text: "Avant de concevoir l'architecture d'intégration, j'ai mesuré jusqu'où le raccourci évident mène réellement. Un standard commun de données fournisseurs existe dans ce secteur, et l'hypothèse tentante consiste à construire dessus et à passer à autre chose.",
            },
            {
              kind: "p",
              text: "J'ai mené une analyse de couverture sur 162 fournisseurs. Environ vingt-deux pour cent étaient atteignables par le standard. Ce seul chiffre a fixé le périmètre de toute la phase achats : le standard est un canal parmi d'autres, pas la fondation, et toute architecture supposant le contraire aurait échoué chez quatre fournisseurs sur cinq.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Réflexion produit",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "Construire un prototype interactif de dix-sept écrans et cinq personas plutôt que du code de production.",
                  why: "Intégrer un grand nombre de portails est un programme, pas un sprint. L'erreur coûteuse n'est pas une intégration lente, c'est une intégration rapide dans le mauvais flux de travail. Un prototype rend ce flux discutable avec les gens qui y vivent, avant d'engager le coût.",
                  tradeoff:
                    "Un prototype n'est pas une preuve de livraison, et je dois dire clairement que cette étape n'est pas livrée.",
                },
                {
                  decision:
                    "Concevoir autour de la demande et de l'exécution plutôt que de la commande directe.",
                  why: "Cela correspond à la répartition réelle de l'autorité et des conditions commerciales dans l'organisation. Combattre cette structure avec du logiciel est un combat que le logiciel perd.",
                  tradeoff:
                    "Un chemin plus lent pour le mécanicien, et un passage de relais qui doit être assez rapide pour ne pas être contourné.",
                },
                {
                  decision:
                    "Faire de la correspondance un objet de premier rang, rattaché à la commande.",
                  why: "La vérité d'un litige d'achat vit dans des fils d'e-mails que personne ne retrouve. Rattacher automatiquement chaque échange fournisseur à sa commande, son vélo, son expédition et sa facture transforme le litige en trace plutôt qu'en souvenir.",
                  tradeoff:
                    "Une complexité réelle de rapprochement et de fils de discussion, pour une fonctionnalité qui ne prouve sa valeur que lorsque quelque chose tourne mal.",
                },
                {
                  decision:
                    "Traiter les données fournisseurs comme récupérées en direct et conservées, plutôt que collectées à l'avance.",
                  why: "Les données de catalogue et de stock périment presque immédiatement, et une réponse périmée présentée avec assurance est pire que pas de réponse. Conserver ce qui a réellement été renvoyé constitue aussi une trace de ce qui était vrai au moment de la commande, ce dont un litige a besoin.",
                  tradeoff:
                    "De la latence à la première consultation, et une couche de cache qui doit être juste.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Solution",
          blocks: [
            {
              kind: "p",
              text: "Une file de commandes au cycle de vie explicite, le rapprochement des commandes et des factures, la visibilité sur la performance et les dépenses fournisseurs, et une boîte partagée où chaque échange fournisseur se rattache à la commande concernée. Le mécanicien formule une demande rattachée à un vélo ; les achats la voient en contexte et agissent ; la finance peut retracer ce qui s'est passé sans interroger personne.",
            },
          ],
        },
        {
          id: "role",
          label: "Mon rôle",
          blocks: [
            {
              kind: "p",
              text: "J'ai documenté l'état des lieux depuis mon propre poste opérationnel, mené l'analyse de couverture fournisseurs, rédigé la spécification de cette étape dans l'ensemble des modules Atlas, défini les cinq personas et leurs parcours, et conçu le prototype interactif sur les dix-sept écrans.",
            },
            {
              kind: "note",
              text: "Je n'ai pas construit cette étape. Elle est spécifiée et prototypée. C'est l'étape un d'Atlas qui est livrée.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Résultat",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Un état des lieux documenté, environ dix-huit minutes par recherche de pièce et près de seize pour cent d'erreur de pièce, qui n'avait jamais été chiffré auparavant.",
                },
                {
                  kind: "measured",
                  text: "Couverture fournisseurs établie à environ 22% de 162 fournisseurs via le standard commun, ce qui a fixé le périmètre d'intégration.",
                },
                {
                  kind: "measured",
                  text: "Un prototype interactif de dix-sept écrans et cinq personas, parcourable de bout en bout.",
                },
                {
                  kind: "target",
                  text: "Identification d'une pièce en moins de trois minutes et taux d'erreur sous cinq pour cent. Ce sont les objectifs auxquels la spécification s'engage. Ce ne sont pas des résultats.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Enseignements",
          blocks: [
            {
              kind: "list",
              items: [
                "Mesurer la couverture du standard commode avant de concevoir autour a été l'heure la plus rentable du projet. Vingt-deux pour cent, ce n'est pas la même architecture que quatre-vingt-dix.",
                "Occuper le poste opérationnel est un avantage déloyal en découverte, avec l'angle mort correspondant : je dois délibérément valider auprès de personnes dont je n'occupe pas le rôle.",
                "Prototyper sur cinq personas a révélé des ruptures de passage de relais qu'aucun parcours mono-persona n'aurait montrées. L'essentiel de la douleur, dans les achats, se situe aux coutures.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Prochaine itération",
          blocks: [
            {
              kind: "list",
              items: [
                "Tester le prototype avec les équipes achats d'un second site, pour distinguer ce qui vaut pour l'opération de ce qui vaut pour mon site.",
                "Intégrer d'abord les fournisseurs au plus fort volume et laisser l'usage réel classer les suivants, plutôt que de viser la couverture pour elle-même.",
                "Instrumenter le temps d'identification dès le premier jour, pour que l'objectif devienne une mesure plutôt qu'une promesse.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Produit", items: ["Spécification de module", "Cinq personas et parcours", "Prototype interactif de 17 écrans"] },
        { group: "Analyse", items: ["Analyse de couverture fournisseurs", "Cartographie du processus existant", "Modélisation SLA et dépenses"] },
        { group: "Architecture conceptuelle", items: ["Modèle de cycle de commande", "Rapprochement commande et facture", "Liaison de la correspondance"] },
      ],
    },

    // ------------------------------------------------------------------ 04
    {
      slug: "parts-marketplace",
      index: "04",
      eyebrow: "Atlas · Étape trois · B2C",
      title: "Parts Marketplace",
      subtitle:
        "Saisissez un numéro de cadre et toute la boutique se restreint aux pièces compatibles avec ce vélo précis. La même couche d'identité, tournée vers l'extérieur.",
      status: "Démonstration en ligne",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Concepteur et développeur unique",
      visual: "marketplace",
      visualCaption:
        "L'identité d'abord, le catalogue ensuite. La compatibilité est résolue avant la navigation, au lieu d'être le problème de l'acheteur au moment de payer.",
      facts: [
        { value: "46", label: "Références sur cinq catégories" },
        { value: "1", label: "Numéro de cadre restreint toute la boutique" },
        { value: "3", label: "Étapes du panier à la commande" },
        { value: "React 19", label: "Avec Vite, déployé sur Vercel" },
      ],
      sections: [
        {
          id: "context",
          label: "Contexte",
          blocks: [
            {
              kind: "p",
              text: "Une fois la couche d'identité interne construite pour Atlas, la question évidente était de savoir si elle valait quelque chose tournée vers l'extérieur. Les particuliers qui achètent des pièces de vélo électrique ont le même problème de fond que l'atelier, sans l'expertise de l'atelier pour compenser.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problème",
          blocks: [
            {
              kind: "p",
              text: "Acheter une pièce de vélo électrique en ligne échoue sur la compatibilité, pas sur la navigation. Le catalogue est généralement correct. Ce que l'acheteur ne peut pas faire, c'est établir avec certitude qu'un composant donné va sur son vélo précis, et les vélos électriques rendent cela nettement plus difficile que les vélos classiques, car le système de motorisation contraint bien plus de la machine qu'on ne l'imagine.",
            },
            {
              kind: "p",
              text: "Presque toutes les boutiques règlent cela en faisant de la compatibilité le problème de l'acheteur, avec une liste de filtres et une clause de non-responsabilité. Il en découle deux mauvais résultats : des paniers abandonnés par ceux qui doutent, et des retours de ceux qui se sont trompés.",
            },
          ],
        },
        {
          id: "users",
          label: "Utilisateurs",
          blocks: [
            {
              kind: "p",
              text: "Une personne qui possède un vélo, n'en est pas experte, a besoin d'une pièce, et dispose du numéro de cadre inscrit sur le vélo. Ce n'est pas un achat plaisir : il s'agit de remettre quelque chose en état de marche.",
            },
          ],
        },
        {
          id: "discovery",
          label: "Découverte",
          blocks: [
            {
              kind: "p",
              text: "Cela vient du travail interne et non d'une étude auprès des particuliers, et je ne vais pas le présenter autrement. Construire le hub de diagnostic a rendu concret le fait que l'identité d'un vélo se résout proprement à partir d'un numéro de cadre, et dès lors la question grand public s'inverse : au lieu de filtrer un catalogue vers le bas, on peut le restreindre dès le départ.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Réflexion produit",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision: "L'identité d'abord, le catalogue ensuite.",
                  why: "L'acheteur saisit un numéro de cadre avant de naviguer, et la boutique se restreint à ce qui va. Cela déplace la charge de la compatibilité de la partie la moins informée vers le système capable d'y répondre.",
                  tradeoff:
                    "Une barrière avant la navigation, exactement le type de friction que les conseils classiques du commerce en ligne recommandent de supprimer. Elle ne se justifie que parce que la réponse qui suit est réellement utile.",
                },
                {
                  decision: "Quarante-six références sur cinq catégories, pas un catalogue complet.",
                  why: "La thèse testée est la navigation restreinte par compatibilité. La largeur de catalogue ne teste rien et coûte des semaines. Un catalogue étroit rend le mécanisme visible.",
                  tradeoff:
                    "Cela se lit comme une démonstration plutôt que comme un produit, et je le présente comme tel.",
                },
                {
                  decision: "Compatibilité affichée sur la fiche, pas au paiement.",
                  why: "La confiance ne vaut quelque chose qu'au moment de l'arbitrage. Confirmer la compatibilité après l'engagement, c'est du réconfort ; la montrer pendant le choix, c'est le produit.",
                  tradeoff:
                    "Plus de densité d'information par fiche, et un problème de mise en page plus difficile sur petits écrans.",
                },
                {
                  decision: "Paiement en trois étapes, sans création de compte.",
                  why: "Une barrière de compte devant une pièce à trente euros, c'est là que la conversion meurt, et l'acheteur n'a aucune raison d'attendre une relation avec le vendeur.",
                  tradeoff:
                    "Pas d'historique de commandes durable ni de levier de fidélisation, deux éléments délibérément hors périmètre de ce qui était testé.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Solution",
          blocks: [
            {
              kind: "p",
              text: "L'acheteur saisit un numéro de cadre. La boutique se restreint aux pièces compatibles avec ce vélo. Une recherche à facettes par marque, système de motorisation et prix affine encore, chaque fiche porte une indication explicite de compatibilité, et le paiement se fait en trois étapes sans compte.",
            },
          ],
        },
        {
          id: "role",
          label: "Mon rôle",
          blocks: [
            {
              kind: "p",
              text: "Concepteur et développeur unique. Conception d'interaction, interface, modélisation du catalogue, logique de compatibilité, développement et déploiement.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Résultat",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Construit et déployé comme démonstration fonctionnelle sur le même modèle d'identité vélo que le produit interne.",
                },
                {
                  kind: "qualitative",
                  text: "Cela montre que la couche d'identité a de la valeur au-delà de l'atelier, ce qui était l'intérêt stratégique de la construire.",
                },
                {
                  kind: "open",
                  text: "Pas de déploiement commercial, donc aucune donnée de conversion ni de retours. La thèse grand public est ici argumentée, pas démontrée.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Enseignements",
          blocks: [
            {
              kind: "list",
              items: [
                "Un modèle de données interne doté d'une colonne vertébrale d'identité claire se révèle être un actif produit, pas seulement de la plomberie. C'était l'enseignement transposable.",
                "Restreindre délibérément le catalogue a maintenu le développement dans un périmètre que je pouvais achever seul, et a rendu le mécanisme plus facile à expliquer qu'un catalogue large.",
                "Sans données de conversion, cela reste un argument. Je préférerais construire la mesure plutôt qu'ajouter des références.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Prochaine itération",
          blocks: [
            {
              kind: "list",
              items: [
                "Tester la barrière du numéro de cadre face à une entrée de catalogue classique, car c'est la décision la plus risquée de la conception.",
                "Traiter correctement le cas du numéro de cadre inconnu. Aujourd'hui le chemin nominal est bien servi, la marge ne l'est pas.",
                "Instrumenter le passage du catalogue restreint au panier, là où la thèse tient ou ne tient pas.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Interface", items: ["React 19", "TypeScript", "Vite", "Tailwind"] },
        { group: "Produit", items: ["Modèle de compatibilité", "Recherche à facettes", "Paiement en trois étapes"] },
        { group: "Livraison", items: ["Vercel", "Git"] },
      ],
    },

    // ------------------------------------------------------------------ 05
    {
      slug: "procurement-request-pipeline",
      index: "05",
      eyebrow: "Outil interne · Livré et adopté",
      title: "Rendre visible chaque demande de pièce",
      subtitle:
        "L'outil qui a remplacé le chat, l'e-mail et le bouche-à-oreille par une file unique. Le plus petit projet ici, et celui dont l'adoption est la mieux documentée.",
      status: "En production, usage quotidien",
      statusTone: "live",
      org: "Upway Germany GmbH",
      period: "2026",
      role: "Concepteur et développeur unique",
      visual: "pipeline",
      visualCaption:
        "Un cycle de vie en quatre étapes dans une vue partagée. Celui qui demande et celui qui achète regardent le même enregistrement.",
      facts: [
        { value: "50", label: "Demandes livrées à la date du relevé" },
        { value: "23", label: "En attente dans la file à la même date" },
        { value: "4", label: "Étapes du cycle de vie" },
        { value: "1", label: "Vue partagée entre demandeur et acheteur" },
      ],
      sections: [
        {
          id: "context",
          label: "Contexte",
          blocks: [
            {
              kind: "p",
              text: "C'est antérieur à Atlas et, en un sens réel, c'est la raison pour laquelle Atlas existe. C'est la plus petite version possible de la même idée : rendre visible un processus opérationnel invisible.",
            },
          ],
        },
        {
          id: "problem",
          label: "Problème",
          blocks: [
            {
              kind: "p",
              text: "Les demandes de matériel arrivaient par chat, par e-mail et parce que quelqu'un m'interpellait dans l'atelier. Elles n'étaient ni suivies ni priorisées, donc régulièrement perdues, parfois achetées deux fois, et impossibles à renseigner.",
            },
            {
              kind: "p",
              text: "Le symptôme le plus coûteux n'était pas la demande perdue. C'était le volume de conversations générées par les gens demandant où en était leur demande : un coût payé par tous, chaque jour, indéfiniment.",
            },
          ],
        },
        {
          id: "users",
          label: "Utilisateurs",
          blocks: [
            {
              kind: "list",
              items: [
                "Mécaniciens et personnel d'atelier formulant des demandes, en général debout à l'établi avec un téléphone.",
                "Les achats, moi, qui traitent la file.",
                "Les responsables d'atelier, qui doivent savoir ce qui bloque un vélo.",
              ],
            },
          ],
        },
        {
          id: "discovery",
          label: "Découverte",
          blocks: [
            {
              kind: "p",
              text: "J'étais le goulet d'étranglement, la découverte a donc consisté à lire ma propre boîte de réception. Ce qui l'a rendue utile, c'est d'avoir remarqué la répartition : une minorité de messages étaient de nouvelles demandes, la majorité des relances de statut. Ce rapport a déterminé toute la conception.",
            },
          ],
        },
        {
          id: "thinking",
          label: "Réflexion produit",
          blocks: [
            {
              kind: "decisions",
              rows: [
                {
                  decision:
                    "Une file partagée visible par le demandeur et par l'acheteur, pas une file côté acheteur.",
                  why: "Si l'essentiel du trafic tient aux relances de statut, alors afficher le statut n'est pas un confort, c'est la fonctionnalité. Une file privée aurait réglé mon problème et laissé celui de tous les autres intact.",
                  tradeoff:
                    "Le travail en cours est visible de tous, y compris quand il est lent. C'est inconfortable, et c'est précisément le but.",
                },
                {
                  decision: "Un identifiant unique sur chaque demande.",
                  why: "On ne peut pas discuter d'une chose qui n'a pas de nom. L'identifiant rend une demande référençable dans un couloir, dans un e-mail et dans un rapport.",
                  tradeoff: "Aucun qui mérite d'être mentionné. Cela aurait dû exister depuis longtemps.",
                },
                {
                  decision: "Deux niveaux d'urgence, pas cinq.",
                  why: "Une échelle de priorité à cinq niveaux devient entièrement urgente en un mois, et devient alors une échelle à zéro niveau qui a coûté plus cher à construire. Deux niveaux imposent un vrai choix.",
                  tradeoff:
                    "On perd de vraies nuances, et il arrive qu'on marque urgent ce qui n'est qu'important.",
                },
                {
                  decision: "Saisie pensée d'abord pour le mobile.",
                  why: "Le demandeur est debout à l'établi, les mains sales, pas assis à un bureau. Un formulaire qui suppose un bureau n'est pas rempli, et un processus que personne n'utilise n'est pas un processus.",
                  tradeoff:
                    "Conception de formulaire contrainte et données moins structurées par demande qu'un formulaire de bureau aurait recueillies.",
                },
              ],
            },
          ],
        },
        {
          id: "solution",
          label: "Solution",
          blocks: [
            {
              kind: "p",
              text: "Un formulaire de saisie pensé pour le mobile alimente une file en temps réel à quatre étapes, ouverte, en attente, commandée, livrée, avec un identifiant unique et un niveau d'urgence sur chaque demande, triée de sorte que la file elle-même indique quoi faire ensuite. Elle a ensuite été étendue à un suivi de stock par zones.",
            },
          ],
        },
        {
          id: "role",
          label: "Mon rôle",
          blocks: [
            {
              kind: "p",
              text: "Concepteur et développeur unique, et aussi utilisateur principal, ce qui est la meilleure et la pire des positions. La meilleure, parce que la boucle de retour est immédiate. La pire, parce que je devais vérifier en permanence que je construisais pour l'atelier et non pour mon propre confort.",
            },
          ],
        },
        {
          id: "outcome",
          label: "Résultat",
          blocks: [
            {
              kind: "outcomes",
              rows: [
                {
                  kind: "measured",
                  text: "Cinquante demandes livrées et vingt-trois en attente dans la file au moment du relevé. Le canal informel du chat et de l'e-mail a été remplacé, pas complété.",
                },
                {
                  kind: "qualitative",
                  text: "Les relances de statut ont nettement diminué dès que le statut est devenu visible, ce qui était l'intention de conception.",
                },
                {
                  kind: "open",
                  text: "Je n'ai jamais mesuré le délai de traitement avant et après. C'est le chiffre évident et je n'ai pas relevé la base de départ, une erreur que je n'ai pas répétée.",
                },
              ],
            },
          ],
        },
        {
          id: "learnings",
          label: "Enseignements",
          blocks: [
            {
              kind: "list",
              items: [
                "L'adoption est venue de la disparition d'un agacement pour le demandeur, pas d'un meilleur système pour moi. Les outils construits pour la personne qui a le problème sont utilisés ; ceux construits pour la personne qui a la file ne le sont pas.",
                "Deux niveaux d'urgence est la décision que j'ai été le plus tenté d'annuler et dont je suis le plus content de ne pas l'avoir fait.",
                "Relevez la base de départ avant de livrer. J'ai ici une bonne histoire d'avant et après, et aucun chiffre pour l'appuyer.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "Prochaine itération",
          blocks: [
            {
              kind: "list",
              items: [
                "Ajouter une mesure du délai par étape, pour que la file montre où elle est réellement lente plutôt qu'où elle en donne l'impression.",
                "Rattacher les demandes au vélo qu'elles bloquent, la jointure qui fait de cet outil une partie d'Atlas plutôt qu'un voisin.",
                "Boucler la boucle vers le demandeur à la livraison, au lieu de compter sur lui pour le remarquer.",
              ],
            },
          ],
        },
      ],
      stack: [
        { group: "Développement", items: ["Google Apps Script", "Application monopage HtmlService", "Google Sheets comme couche de données"] },
        { group: "Produit", items: ["Cycle de vie en quatre étapes", "Saisie pensée pour le mobile", "Visibilité partagée du statut"] },
        { group: "Accès", items: ["Authentification Workspace", "Vues selon le rôle"] },
      ],
    },
  ],
};
