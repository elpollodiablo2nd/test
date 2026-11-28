# Thomas Baignères - Olvid - Concurrencer WhatsApp sans collecter une seule donnée

- Host: Léna
- Guest: Thomas Baignères

**Léna** [00:04]: Bonjour, je m'appelle Léna. Bienvenue sur mon podcast. Ici, je donne la parole aux dirigeants et aux entrepreneurs qui bâtissent la sécurité. A chaque épisode, je mets en avant un parcours et je décrypte comment ils naviguent dans cette industrie. Bonne écoute ! Bienvenue dans In Security We Trust. Ici, on accueille celles et ceux qui bâtissent la sécurité. Mon invité du jour a soutenu une thèse en cryptographie à l'EPFL en 2008. Pendant 7 ans, il a été expert crypto en cabinet de calcul des preuves des protocoles. En 2019, il monte Olvid avec trois autres cofondateurs, une messagerie sans annuaire, sans numéro de téléphone où le serveur ne voit rien. Et puis, novembre 2023, une circulaire de Matignon somme les ministres de désinstaller WhatsApp, Signal et Telegram et de passer sur Olvid. La plus sûre du monde, dit le gouvernement. 100 000 utilisateurs à l'époque face à WhatsApp et ses milliards. Un chercheur qui a dû apprendre à vendre. Voilà ce qu'on va démonter aujourd'hui. Thomas Baignères, bienvenue.

**Thomas Baignères** [01:04]: Merci, merci beaucoup de m'avoir invité.

**Léna** [01:06]: Avec plaisir. Je te laisse te présenter avec tes mots et compléter peut-être mon intro.

**Thomas Baignères** [01:10]: Tu as déjà tout dit. Donc oui, moi, je suis... A l'origine, je suis chercheur en cryptographie, donc effectivement, test de doctorat à l'EPFL. J'ai ensuite toujours été dans le milieu de la cryptographie, dans le cabinet de conseil. Alors, le cabinet de conseil, c'est une petite start-up qui s'appelle CryptoExperts, qui existe toujours d'ailleurs, qui va très bien, et qui n'engage que des docteurs en cryptographie, où ils font toujours d'ailleurs de la cryptographie sur mesure. Quand il y a certaines entreprises ou l'État qui a besoin de solutions qui n'existent pas sur l'étagère, ils vont voir CryptoExperts et CryptoExperts les aide à construire ce qui va bien pour ne pas se faire casser en 24 heures. Oui, on va creuser ça. Exactement. Et d'ailleurs, c'est là-bas qu'est née, à l'époque où j'y travaillais, la jeunesse d'Olvid. Mais on pourra en parler, évidemment.

**Léna** [01:53]: Top. Au programme de l'épisode d'aujourd'hui, donc en effet, peut-être revenir sur ta vie de cryptographe, la jeunesse d'Olvid évidemment, comment on aborde ce marché en France qui était et encore dominé par des solutions étrangères. On va revenir sur un peu le sacre de l'ANSSI sur la solution Olvid et globalement ce que vous envisagez pour Olvid pour les années à venir. Ça te convient ?

**Thomas Baignères** [02:21]: Parfait.

**Léna** [02:21]: Parfait. Génial. Avant que Colvid existe, tu as fait un doctorat en cryptographie à l'EPFL. Globalement, ça consiste en quoi et sur quoi tu as soutenu ta thèse ? C'est vulgarisé. Il faudrait que je m'en rappelle. Vulgarisé pour tous ceux qui ne sont pas cryptographes.

**Thomas Baignères** [02:41]: Alors, la cryptographie, c'est très, très vaste. On la fasse immerger. Je pense que les gens se disent, OK, ça va être pour sécuriser les communications. Et quelque part, on est revenu aux origines de ce qu'on croit être la cryptographie en faisant Olvid. On est revenu à la base de ce qu'elle fait. Mais elle peut faire tellement de choses. Moi, je me suis occupé d'un tout petit morceau de ce qu'il est possible de faire avec la cryptographie. Mon objectif... Alors, comment je vais le faire ? En cryptographie, on va faire ça en simple. Il y a vraiment, on va dire, deux grandes sections de la cryptographie, la cryptographie à clé secrète et la cryptographie à clé publique. Même si ça ressemble dans les termes, en fait, les mathématiques qui sont derrière sont assez différentes en cryptographie avec les publics. On va avoir beaucoup d'algèbres, des choses de cette nature-là. En cryptographie avec les secrètes, on est plus dans le black art. Je ne sais pas comment dire. Il y a des espèces de recettes de cuisine qui, parfois, sont prouvables, parfois ne le sont pas, qui sont juste liées à l'historique des différents algorithmes qui ont été... Proposé, puis cassé, parce que la cryptographie, ça marche beaucoup comme ça. Il y a des gens qui créent des algorithmes, qui les proposent de manière publique, qui disent exactement comment ils doivent fonctionner. Et puis, il y a une autre catégorie de cryptologues. Je dis cryptologue, en fait, parce qu'on m'a corrigé un jour. On pourrait y revenir, mais c'est un point de détail de vocabulaire. Mais il faut faire attention au vocabulaire en cryptographie. Bref, et des cryptologues qui arrivent, c'est vrai parce que j'ai dit cryptographe, moi, c'est ça ? Oui, mais moi, c'est ce que j'ai toujours dit aussi. Sauf qu'un jour, je me suis fait allumer par un monsieur adorable de l'ARCSI, des anciens du chiffre, qui m'a dit, si vous étiez un cryptographe, vous seriez une machine. Le cryptologue, c'est lui. Voilà, donc maintenant, par respect pour ce monsieur qui m'a appris quelque chose après ma thèse, alors que bref, voilà, parenthèse fermée. Donc c'est un jeu de ping-pong, en fait, entre des gens qui proposent des solutions et des gens qui essaient de les casser. Et moi, mon objectif, c'était d'une certaine manière de casser certains algos. Notamment l'AES sur lequel je me suis penché pendant des années, avec un succès tout à fait mitigé, puisqu'il existe aujourd'hui, qui va très bien, donc ça n'a pas suffi. Et vu que je n'arrivais pas à le casser, je me suis dit, je vais essayer d'en prouver la sécurité, on va essayer de se retourner là-dessus. Et là, par contre, il y a eu des résultats qui étaient assez sympas, qui nous ont valu des articles qui ont très bien marché. Je faisais essentiellement des preuves de sécurité, donc des choses qui permettent d'évaluer de manière quantitative. Prouvable. C'est oui ou non, cette almonie sera cassable. Qu'est-ce qu'il faudrait pour réussir à le casser, pour démontrer qu'en fait, il faut tellement que ça ne va pas être possible de le casser, donc il est sûr.

**Léna** [05:05]: Ok, parce que ce n'est pas suite à ce que tu as prouvé dans ta thèse, il n'y a pas eu des changements, justement, dans le mécanisme d'AES ?

**Thomas Baignères** [05:15]: Non, parce qu'il était déjà standardisé, en fait. Donc, il n'était pas question de faire des changements. Il y a eu deux petites choses que j'aurais bien aimé qui existent dedans, mais c'était déjà trop tard. Mais dans le monde de la recherche académique, on a quelque part toujours 20 ans d'avance, donc on se demande c'est quoi la prochaine étape. Et chacun, chaque chercheur apporte son petit grain de sel, et c'est ça qui donne de magnifiques résultats à la fin.

**Léna** [05:36]: Oui, ok, intéressant. Une fois ta thèse en poche, donc tu as commencé chez CryptoExperts dont tu parlais.

**Thomas Baignères** [05:45]: J'ai fait un bref passage en Belgique, entre les deux, où je travaillais pour une entreprise qui s'appelle Smals, qui en gros fait toute l'informatique de l'État belge, pour dire les choses simplement. Des gens adorables, où j'ai passé un an et demi, quelque chose comme ça. Quelque part, j'étais le monsieur crypto de l'équipe de recherche. Je faisais en gros le pont entre des avocats qui, ils ne m'en voudront pas, ne comprennent pas grand-chose à la cryptographie, et des développeurs qui ont fait beaucoup de mal à communiquer avec les précédents. Et moi, je faisais le pont entre les deux. Je m'assurais que la cryptographie était implémentée dans les règles de l'art, dans les produits de l'État. Et je faisais l'intermédiaire entre les deux pour qu'ils arrivent à communiquer. Une autre forme de cryptographie.

**Léna** [06:24]: Donc ça pendant un an et demi ?

**Thomas Baignères** [06:25]: Pendant un an et demi. Et à cette époque-là, j'ai été contacté par quelqu'un qui s'appelle Pascal Pallier, qui est un cryptologue, qui est très célèbre dans notre milieu, qui est aussi célèbre que sympa. Un type absolument, absolument formidable. Maintenant, c'est un ami, en fait. Et il m'a proposé de rejoindre la startup CryptoExperts qu'il venait de créer. Et pour être totalement transparent, j'ai signé le contrat, je n'ai pas regardé le salaire. Pour dire à quel point j'avais envie de bosser avec les gens qui composaient la boîte.

**Léna** [06:51]: Souvent, on rejoint des personnes avant de rejoindre des entreprises. Ok, donc globalement, le conseil en cryptographie, ça se matérialise comment ? C'est quoi ?

**Thomas Baignères** [07:01]: Qu'est-ce que je peux vous donner comme exemple ? Je peux vous donner des exemples concrets. Je pense que c'est assez vieux pour que je ne me fasse pas disputer. Un exemple concret de l'époque, une entreprise vient nous voir et nous dit, voilà, on a des grandes bases de données de numéros de cartes de crédit. Et on ne peut pas les laisser en clair. Aujourd'hui, elles sont en clair. Ce n'est plus possible parce qu'il y a des normes et des choses qui nous obligent à les chiffrer. Sauf que nos bases de données, elles s'attendent à recevoir un numéro de carte de crédit, pas une chaîne de caractère quelconque, un truc qui ressemble à un numéro de carte de crédit. Et on a besoin de chiffrer un numéro de carte de crédit pour que le chiffré, le résultat, ressemble à un numéro de carte de crédit. Mais, nous disent-ils, on a fait un algo, on a fait un truc.

**Léna** [07:40]: Ça, c'est une banque qui vient voir le type d'institution ?

**Thomas Baignères** [07:45]: Ça pourrait être une banque. C'est exactement. Dans ce cas précis-là, mais il y en a eu tellement. Oui, plein de cas d'usage. Parce que la cryptographie est partout, en fait. Mais là, en ce cas, ça pourrait plus être une banque. Et en fait, ils nous donnent un Excel, ce qui part très mal, qui démontre leur système de chiffrement. Donc, ils nous ont dit, est-ce que vous pourriez étudier cette chose-là et nous dire si c'est sûr ? Donc, on l'a cassé en 24 heures parce que ça ne s'improvise pas, c'est normal, ça fait partie. Je ne me moque pas du tout. Non, bien sûr, c'est un métier. C'est juste un métier. Il y avait 2-3 erreurs qui sont des erreurs connues. Bref, donc là, le travail, ça a été de dire, bon, voilà, on l'a cassé, ça, on ne va pas vous le facturer parce que c'était plutôt sympa en plus à faire parce que le truc était bien. En fait, il y avait des choses qui étaient de bonnes idées. Mais pas suffisamment. Et donc, le travail, ça a été de créer un algorithme dans les règles de l'art qui répond à leurs besoins. En s'inspirant aussi de la recherche publique, parce qu'on n'inventait pas tout non plus, j'ai l'impression.

**Léna** [08:36]: Oui, c'est assez concret. Ok, donc tu passes 7 ans là-bas ?

**Thomas Baignères** [08:41]: Oui, c'est ça.

**Léna** [08:42]: Et c'est là que tu rencontres un de tes futurs associés ?

**Thomas Baignères** [08:45]: Alors, le futur associé, Mathieu Fignès, non, je le rencontre en fait à l'EPFL au début de notre histoire. Et j'aurais dû le dire tout de suite, parce qu'on a fait quasiment toute notre... Pas toute notre carrière ensemble, parce que lui a fait une thèse, c'est un normalien qui a fait une thèse à l'INRIA, qui faisait son post-doc à l'EPFL. Pour la petite histoire, quand il rejoint l'EPFL, le labo de recherche de Serge Vaudenay, qui est toujours d'ailleurs le professeur en charge du laboratoire de crypto de l'EPFL, on le met dans mon bureau. Donc on est deux dans le bureau. Et lui, il avait fini sa thèse de doctorat. Et puis il s'intéresse absolument à tout. Ça n'a toujours pas changé d'ailleurs. Et puis il me regarde et il me dit, est-ce que tu veux m'expliquer ce sur quoi tu travailles depuis trois ans ? Bah ouais, très bien. Donc je me mets au tableau, je commence à lui expliquer. Il comprend absolument tout en deux jours. Et là, je me dis que j'allais faire un prodige qui ne va jamais falloir que je lâche. Voilà, parce que le type est absolument prodigieux. Et on a fait tous les articles qu'on a pu faire après, que j'ai pu faire après. Je les ai là. Quasiment tous avec lui. Et en fait, on ne s'est jamais vraiment quitté. Il y a juste le passage en Belgique, lui était en France, il était professeur à l'INSTA, et on s'est retrouvé chez CryptoExperts, parce que c'était le... Comme j'ai dit, il ne fallait pas que je le lâche.

**Léna** [09:53]: C'est ça. Et donc, chez CryptoExperts, vous êtes resté combien de temps ? À peu près 7 ans.

**Thomas Baignères** [10:00]: Et c'est là qu'est née l'idée d'Olvid. Deuxième exemple de choses qu'on pouvait faire, on faisait aussi des études, donc il n'y avait pas forcément que du code ou de la conception. Il y a aussi des questions du genre, mais signal, WhatsApp, c'est bien ? Où est-ce qu'on se situe ? Parce qu'au-delà de la plaquette marketing, est-ce qu'on peut avoir un avis ? Et donc, on a rendu notre avis et on s'est dit à l'époque, comment dire, que les prétentions de sécurité et ce qui tournait comme... Ce que les gens pensaient être vrai ou ce qu'il n'était pas, etc., était un peu loin, on va dire, de la réalité technique des solutions. Et comme on était extrêmement en prétention, on s'est dit, mais en quelques petits déjeuners, on devrait être capable de faire quelque chose de mieux, au moins sur le papier. Mais il a fallu beaucoup de petits déjeuners, vraiment beaucoup, parce que ça a mis deux ans à peu près, pour réussir à faire quelque chose qui, à la fin, nous semblait... Enfin, était, est, puisque c'est devenu Olvid, beaucoup plus sûr que cette solution, on pourra revenir sur le pourquoi après, mais aussi utilisable, parce que toute la difficulté est là, parce que faire un truc super sûr, c'est pas si compliqué, mais utilisable par le plus grand nombre, c'est un enfer. C'est vraiment compliqué, et d'ailleurs, même pour Olvid, la première version, on peut pas exactement dire qu'elle était utilisable par tous, même si on avait cette prétention à l'époque, on a fait bien mieux par la suite.

**Léna** [11:13]: Donc là, juste, on est en 2000, si tu dis que t'as mis deux ans à peu près, donc on est en 2017, puisque Olvid, officiellement, est sorti en 2019, officiellement, de ce que j'ai lu. Vous êtes toujours que deux, avec Mathieu, ou entre-temps, il y a des gens qui nous ont rejoints ?

**Thomas Baignères** [11:29]: Alors, il y a des gens qui nous ont rejoints en 2019. Voilà, on a Cédric Sylvestre qui nous a rejoints, et Jacques-André Bondy nous a rejoints aussi. En gros, on ne peut pas, à mon avis, faire une entreprise avec deux profils qui sont quand même très, très similaires. Deux docteurs en crypto qui ne connaissent pas grand-chose au business development, encore que Mathieu a certainement encore des choses que j'ignore tellement il est fort. Mais bref, il y a les problèmes de marketing, les go-to-market, les business plans. Il y a énormément de choses qu'on peut évidemment apprendre à faire. Mais il vaut beaucoup mieux s'entourer de gens dont c'est le métier, qui le font bien et qui évitent des écueils. Donc, on s'est entouré des meilleurs possibles. Et on était quatre en 2019.

**Léna** [12:12]: Et vous vous connaissiez d'avant ou vous avez fait un appel à... Alors, on se connaissait.

**Thomas Baignères** [12:16]: On se connaissait d'avant. Je crois que ça, c'est indépendamment du domaine dans lequel vous lancez votre startup. S'associer avec des gens avec qui on peut travailler. Ça ne doit pas nécessairement être des amis au début. Ça le deviendra forcément si on arrive à s'entendre. Aujourd'hui, on est amis absolument. Mais je pense que c'est très important de s'encadrer de gens qui sont plus forts que soi et en qui on a immensément confiance. Les deux sont fondamentaux parce que ce n'est pas facile. Honnêtement, ce n'est pas simple. Il y a forcément des moments de stress. Que ce soit quand ça va mal et même quand ça va bien, parce qu'on n'a pas envie de rater le coche quand les choses vont bien. Et ces moments de stress-là, si on n'est pas avec des gens qui sont, on va dire, câblés à la perfection, qui réussissent à rester calmes dans des moments compliqués, avec qui on a confiance, où on se dit, c'est des choses-là qui doivent être faites, je sais à quelle sera faite. Hyper bien. Mieux que si je le faisais moi-même. C'est hyper important.

**Léna** [13:07]: Oui, bien sûr. Et donc, globalement, Jacques-André, il est plutôt... Est-ce qu'aujourd'hui, il a cette casquette marketing qui était son parcours de base ? Et pareil pour... Cédric, qui est plutôt lui, côté business. C'est toujours le cas aujourd'hui.

**Thomas Baignères** [13:24]: C'est toujours le cas aujourd'hui. Ça n'a pas bougé. Même s'il y a énormément de choses qui se décident à quatre, toutes les choses vraiment cruciales se font très, très souvent à quatre. Mais après, dans le run, day to day, chacun son...

**Léna** [13:39]: Oui, bien sûr. Et pourtant, c'est toi qui as la casquette de CEO aujourd'hui. Comment ça s'est fait ? Parce que c'est vrai que ce n'est pas... Comment, en tout cas, que ce soit les profils tech qui endossent la casquette de CEO, parce qu'avec tout ce que ça représente aujourd'hui, donc des présences au salon, sur les médias et autres.

**Thomas Baignères** [14:00]: Alors, ça ne me déplaît pas. Je crois que ça commence par là. Il y a des fois où je me demande si c'était vraiment le bon choix. Parce que ça peut parfois être pesant et ça l'a parfois été. Donc, on pourra y revenir. Mais dans les moments notamment... La directive de Mme Borne, où il y a eu un enchaînement d'événements dans la presse, où tout d'un coup, on passe d'un personnage complètement confidentiel à presque une personne publique.

**Léna** [14:28]: Vous êtes sous les...

**Thomas Baignères** [14:30]: Tout à fait, on reste calme.

**Léna** [14:31]: Non, mais Olvid, en tout cas, passe...

**Thomas Baignères** [14:34]: Et on peut en prendre... Les réseaux sociaux font que parfois, on peut en prendre plein la figure, à titre personnel. Et on peut être, je pense, qui on veut quand on n'est pas prêt. Et à l'époque, je ne l'étais pas. Ça peut être compliqué à vivre. Donc, moi, ce n'est pas une période que j'ai particulièrement appréciée, alors que c'est probablement celle qui a un des points d'inflexion les plus importants de la boîte vers le haut. Donc, c'est paradoxal. Oui, bien sûr. Mais voilà, c'est le genre de choses que j'ai appris à gérer depuis.

**Léna** [15:01]: Intéressant. C'est intéressant quand on prend des rôles, parfois malgré nous, mais qui peuvent apporter beaucoup dans un développement perso.

**Thomas Baignères** [15:13]: Ça, j'ai eu de la chance. Et je pense qu'on n'a pas assez de boîtes en France où les techs sont à la tête de la boîte. C'est une condition nécessaire, mais en France, on a très souvent tendance à dire qu'il ne faut surtout pas que ce soit un tech parce qu'il ne sera pas capable de comprendre le marketing, parce qu'il ne comprendra pas le business dev. C'est complètement faux il suffit de faire ce que j'ai dit tout à l'heure c'est de faire confiance à des gens qui vont venir vous expliquer que non, on ne peut pas juste tout colorer en open source et que tout soit gratuit parce que sinon à un moment donné il va y avoir un problème de revenus ou alors il faut trouver le modèle économique qui tourne autour mais bref, il y a une certaine réalité qu'on n'a effectivement pas envie d'entendre mais qu'il faut être capable d'écouter Oui bien sûr,

**Léna** [15:50]: et puis les techs ne vivent pas non plus dans des grottes et ont des consciences aussi des enjeux business qui peuvent entourer une entreprise. Et c'est vrai que cette double casquette, elle est finalement hyper intéressante.

**Thomas Baignères** [16:05]: Et puis, elle a un avantage, c'est que quand on intervient, la plupart du temps, en tout cas, autant que faire se peut, on sait ce qu'on raconte.

**Léna** [16:11]: Bien sûr.

**Thomas Baignères** [16:12]: Et on sait qu'on ne pourra pas au moins être repris sur des éléments qui sont fondamentaux. Et sur toute la partie, l'articulation entre le marketing et la tech, je pense qu'il est fondamental que quand on dit quelque chose, ce soit soutenu par une technologie qui est en cohérence absolue avec le message marketing. Toujours. C'est une question de transparence et d'honnêteté. Et dans ce qu'on fait en particulier, je pense que c'est crucial. On fait une messagerie grand public, quelque part. Les prétentions de sécurité, elles doivent être claires. On doit les expliquer de la manière la plus simple qui soit, sans être simpliste, sans être menteur. Pour ça, c'est bien de comprendre vraiment les fondements pour être capable de répondre à toutes les questions qu'ils peuvent me poser dessus, par exemple. J'espère.

**Léna** [16:57]: Je pense que ça devrait aller. Mais oui, et ça, tu as beaucoup adapté ton discours au fil des années, parce qu'en fonction de qui tu as en face de toi, si tu as un autre cryptologue, par exemple, en face de toi, VS quelqu'un comme média grand public, si je puis dire, tu es capable d'aller dans un niveau de taille hyper précis.

**Thomas Baignères** [17:17]: Je ne sais pas si j'en suis capable, mais en tout cas, oui. J'en suis plus capable maintenant qu'en 2019, quand je faisais mes pitchs. Parfois, je faisais des pitchs grand public à l'époque, parce qu'on est dans des accélérateurs. On était chez Agoranoff et ils nous ont fait faire des pitchs. On a été à Banque Postale, qui nous a fait faire je ne sais combien de dizaines de pitchs. Et les pitchs se terminaient à l'époque un peu toujours de la même façon, où les gens venaient me voir en disant « C'était génial, merci, j'ai appris plein de trucs. » Donc, je n'ai pas tout compris. Mais vous avez l'air super fort. Bon, ça ne suffit pas, il va falloir faire mieux que ça. Donc, on a effectivement travaillé.

**Léna** [17:46]: Tu as travaillé sur le discours.

**Thomas Baignères** [17:48]: Effectivement, le discours. Mais en fait, il est différent aujourd'hui en fonction des gens qui vont s'adresser. Et si c'est un cryptologue, j'envoie Mathieu. C'est fini. Les trucs trop techniques, maintenant, je fais le CTO.

**Léna** [17:59]: Ok. Olvid, c'est l'anagramme de vidéo ?

**Thomas Baignères** [18:03]: Non, c'est la même racine que Ol Vidal en espagnol. Donc c'est le droit à l'oubli. L'idée, c'est que quand quelque chose est publié sur Internet, et moi, je pense toujours, quand je dis ça, aux réseaux sociaux, où nos enfants postent des photos, des messages, toutes sortes de choses, qui font les mêmes bêtises quelque part que celles que moi j'ai pu faire à l'époque, sauf que moi j'avais une chance incroyable, c'est que tout ça n'existait pas. Ce qui fait que toutes les bêtises que j'ai pu faire, à part moi, je pense que tout le monde les a oubliées. Et c'est bien, c'est très bien. Le droit à l'oubli est fondamental pour avoir le droit d'exister, de s'exprimer à une époque de la vie, surtout cette époque-là où on a besoin de trouver ses marques. Et trouver ses marques, c'est forcément faire des erreurs. Et je frissonne à l'idée que ces erreurs qu'ils font aujourd'hui leur retombent en pleine figure dans 10 ans quand ils vont chercher un job parce que l'Internet a une mémoire monumentale. Et ce droit à l'oubli, il n'existe que d'une seule façon, c'est que le seul moyen de le garantir sur Internet, c'est de ne pas donner de données. C'est le seul moyen. Parce que demander à des boîtes comme Meta, est-ce que vous pourriez supprimer mon compte ? Je ne dis pas qu'ils ne font pas le travail en améconscience, mais est-ce que vraiment, à quel moment on a la certitude absolue, scientifique, technique, que les choses ont été faites, qu'il n'y a pas un... Une sauvegarde, un backup quelque part, qui pourrait ressurgir, ou des gens qui ont copié la photo, indépendamment de la bonne volonté ou de la mauvaise volonté de Meta. Je prends Meta en exemple, parce qu'il est plus connu que tous, mais c'est un petit peu...

**Léna** [19:30]: Oui, à quel point c'est compliqué aussi de communiquer avec ces plateformes-là, aussi en tant que citoyen, et d'aller au bout du process, de leur demander d'oublier certaines informations, certaines données. C'est très dissuasif. Ok, donc en effet, moi j'avais en tête que c'était plutôt l'anagramme de vidéo, mais je me demandais aussi, puisqu'il n'y a pas forcément de vidéo, en tout cas sur les premières versions, à quoi ça correspondait. Donc ok, ça démarre en 2019, donc entre 2017 et 2019, globalement, c'était un peu les prémices du développement. Comment vous êtes arrivé à une première version ?

**Thomas Baignères** [20:11]: Alors, il a fallu... Avant 2017, c'est essentiellement de la R&D. C'est du temps passé au tableau, des preuves de sécurité. Un travail qui se rapproche vraiment beaucoup de ce qu'on faisait à l'époque. On était chercheur en crypto. Quand je dis à l'époque, on était chercheur, c'est pendant nos thèses de doctorat, où là où vraiment c'était... On passait nos journées à faire de la recherche. Le temps de travail qu'on accordait à ce qui allait devenir Olvid, ça ressemblait à ça. Puis il y a eu deux ans, à partir du moment où on a eu une sorte de démonstrateur qui était codé en Python, absolument n'importe comment, en ligne de commande, on s'est dit « Ok, là on a quelque chose, on quitte CryptoExperts et on passe deux ans à coder les premiers clients iOS, donc pour Apple, Android. » Et ça, on est parti from scratch. On part de zéro ligne de code et on refait toute la stack technologique, donc réseau, chiffrement, même les interfaces. J'ai appris à coder des interfaces. On a absolument tout fait avec Mathieu. Lui, il a fait toute la partie Android. Plus la partie serveur. Moi, je me suis occupé de la partie iOS. Donc, ça fait, à l'époque, quand on a sorti les premières versions, je ne sais plus, de l'ordre de 150 000 lignes de code, un truc comme ça. Chacune des versions.

**Léna** [21:23]: Et le constat de départ, c'est que, globalement, le chiffrement de bout en bout avec les acteurs existants sur le marché, donc WhatsApp, Signal, ne tenait pas ?

**Thomas Baignères** [21:33]: Alors, en fait, la sécurité, c'est deux choses. C'est-à-dire que dans le message marketing, il y a étonnamment, tout le monde parle de chiffrement de bout en bout. Et c'est en fait paradoxal parce que quand on parle de chiffrement, on parle déjà de quelque chose de technique. En réalité, si on prend un petit peu de recul et si on ne parlait pas de chiffrement, si ça n'avait pas été démocratisé par le marketing de WhatsApp ou de Signal, on ne parlerait pas de chiffrement, qui est vraiment quelque chose de très technique en cryptographie. On parlerait peut-être de conversation privée. En fait, l'idée, ce que les gens se font comme idée, je pense, d'une conversation privée, ils se disent, on se met dans une pièce qui ressemble peut-être à celle-ci, on va peut-être enlever les micros, et on se parle. Et personne ne peut écouter. Donc, on sait à qui on parle. Et on sait que personne d'autre n'écoute. C'est deux choses, ce que je viens de dire. On sait à qui on parle, c'est l'authenticité de l'interlocuteur. Et on sait qu'il n'y a pas de micro, en l'occurrence, mauvais exemple, mais personne d'autre ne peut écouter. Donc, c'est deux aspects, l'authenticité et la confidentialité. C'est deux choses, la sécurité. La confidentialité, c'est le chiffrement. Et tout le monde parle de ça. WhatsApp parle de ça, Signal parle de ça, tout le monde parle de ça. Et ça, c'est de bout en bout. Et on pourra revenir à ce que ça veut dire après. Grosso modo, il n'y a pas un serveur quelque part qui joue de rôle dans la cryptographie. Par contre, l'authentification, savoir à qui on parle, sur Signal, sur WhatsApp, sur plein de messageries qui font du chiffrement de bout en bout, l'authentification, elle, ne l'est pas du tout. Ça veut dire quoi concrètement ? Quand on entre en contact avec quelqu'un sur WhatsApp ou sur Signal, on rentre via un numéro de téléphone. Notre application contacte un annuaire centralisé de la solution qui nous donne les clés, clés publiques du destinataire. Et cette clé publique du destinataire, on espère que c'est bien la clé publique du destinataire et pas une clé publique autre dont la clé privée s'est connue par un tiers. Et en fait, il y a toutes sortes d'attaques qui sont basées sur cette idée simple que finalement, il y a un intermédiaire qui lui-même, cet annuaire dont je parlais, dépend d'autres intermédiaires, du réseau SMS. Bref, il y a toutes sortes d'intermédiaires qui font que l'authentification, elle, n'est pas de bout en bout. Et là, tout d'un coup, on se retrouve dans un modèle où, en fait, on n'est pas trop sûr de savoir à qui on parle. Technologiquement, on ne sait pas, en fait, à part en faisant confiance au tiers, à l'annuaire. Donc, on ne sait pas trop à qui on parle. Par contre, on sait que c'est super chiffré vers cette personne-là. Ça n'a aucun sens. En fait, l'authentification est un préalable absolu à la confidentialité. Nous, ce qu'on a fait, c'est de dire, ben voilà, L'idée, ça doit être de se protéger du réseau dans son intégralité, y compris de notre propre infrastructure serveur ou de toute infrastructure serveur, en fait. Et on doit être capable de dire aux gens, voilà, si vous utilisez cette solution-là et que vous faites la démarche, vous suivez la démarche dans l'application, vous savez, scientifiquement, on peut vous prouver. Que quand vous avez un message qui provient d'Alice, vous avez la garantie cryptographique que c'est Alice qui vous l'a envoyé et que personne d'autre qu'elle et vous ne pouvez le consulter. C'est aussi bête que ça.

**Léna** [24:22]: Si on image vraiment gros smile pour que l'ensemble des auditeurs puissent comprendre, imaginons qu'on a un coffre-fort avec des informations. Tu me dis si j'ai le cas parce que j'image beaucoup. On a un coffre-fort avec nos informations dedans, notre message. Là, on est sûr que ce qu'il y a dans le coffre-fort, c'est sécurisé puisque c'est fermé à double tour. Il y a des clés dans tous les sens et des codes. Par contre, le livreur qui va emmener ce coffre-fort à mon destinataire, on n'est pas sûr qu'il le dépose au bon destinataire, en fait.

**Thomas Baignères** [24:53]: Ce qui ne serait pas un problème, parce que le coffre-fort, en fait, la question, c'est qui en a le code ? Qui est capable de l'ouvrir ? Si c'est le destinataire, il n'y a pas de problème. En fait, le problème, il est avant. C'est-à-dire que dans toutes les démonstrations, elles commencent exactement comme celles que tu viens de donner. On dit, on a un coffre-fort, mais la question, c'est d'où il sort ?

**Léna** [25:07]: Qui ? T'as donné ce coffre ? J'ai, moi...

**Thomas Baignères** [25:09]: Et en fait, ce qu'il te faut, c'est le coffre.

**Léna** [25:10]: Acheter un coffre-fort.

**Thomas Baignères** [25:11]: Tu l'as acheté. Si toi, tu l'as acheté, c'est-à-dire toi qui en connais le code, ton destinataire ne sera pas capable de l'ouvrir. En réalité, c'est dans le sens que ça marche. C'est ton destinataire qui achète un coffre-fort et ce qu'il veut, c'est te le donner à toi pour que tu puisses mettre les informations que tu veux lui transmettre dedans.

**Léna** [25:23]: Ok.

**Thomas Baignères** [25:24]: Donc, ton destinataire, il va faire livrer le coffre-fort. Et là, il y a ton livreur qui dit, tiens, voilà le coffre-fort, je te promets que c'est le bon, que c'est bien celui qui t'a été envoyé. C'est exactement là que se situe le problème. Parce que s'il donne un coffre-fort dont il a le code, tu mets tes informations dedans, tu le fermes, et tu n'as pas moyen de savoir qui est capable de l'ouvrir. C'est exactement ça le problème. Nous, ce qu'on fait, c'est qu'on donne la possibilité aux gens de s'assurer que les coffres-forts qu'ils ont proviennent bien de la personne qu'ils ont en tête.

**Léna** [25:52]: D'accord, c'est clair. Et donc, le parti pris chez Olvid, globalement, c'est d'avoir une solution sans annuaire.

**Thomas Baignères** [26:00]: C'est exactement ça. Parce que dès qu'il y a un annuaire, en fait, à quoi il sert ? Il sert justement à distribuer les coffres forts. Et puis, il y a un cercle vertueux, enlever l'annuaire, c'est qu'on n'a plus besoin de demander de données personnelles. Pourquoi est-ce que des solutions comme Signal et WhatsApp les demandent ? C'est parce que quand on veut entrer en contact avec quelqu'un, il faut bien à un moment donné qu'on dise avec qui. Donc, il faut un identifiant qui préexiste. Pour pouvoir dire à l'annuaire, en fait, j'aimerais le coffre-fort de ce numéro de téléphone-là. Voilà, dans une marche standard où tout va bien, Signal ou WhatsApp vont faire leur travail et vont donner le bon coffre-fort. Mais pour ça, il faut être capable de dire, toi, quand tu veux me contacter sur une de ces solutions, j'aimerais le coffre-fort de Thomas à qui correspond tel 06.

**Léna** [26:41]: D'accord. Ok.

**Thomas Baignères** [26:42]: Donc, il n'y a pas ça.

**Léna** [26:43]: Il n'y a pas ça. Et globalement, ça, ça a été le point structurant au début. C'est votre parti pris et vous avez tout construit autour de ça. Ok. Il n'y a aucune autre messagerie dans le monde qui fonctionne sur ce principe-là ou juste pas les grosses ?

**Thomas Baignères** [27:02]: Alors, pas les grosses. Il y en a forcément une quelque part, parce que des messageries, depuis le début de l'vide jusqu'à aujourd'hui, on en a vu arriver certaines, disparaître d'autres. Il y en a tout le temps et je n'ai même pas la prétention de les connaître toutes, parce qu'il y en a vraiment énormément. Parfois, elles sont utilisées de manière hyper marginale, parce que c'est compliqué. Je ne pourrais pas me permettre de dire qu'il n'en existe pas. Il y a une messagerie relativement récente qui s'appelle SimpleX Chat. Rien à voir avec le réseau social de notre ami Alan. Enfin, ami. Quoi qu'il en soit. Qui a un fonctionnement similaire, mais qui ne force pas, si j'ai bien lu leur protocole, qui ne force pas une réelle authentification des fameuses boîtes ou des fameux coffres dont tu parlais tout à l'heure. C'est-à-dire qu'on a bien un coffre qui n'est pas passé par un tiers, en tout cas pas par un annuaire centralisé. Mais on n'a pas une garantie cryptographique qu'il provient bien de la bonne personne. Mais ils sont sur un modèle néanmoins qui est similaire. Ils donnent la possibilité de faire ce qu'on fait, mais ils ne le forcent pas. Nous, on a fait ce qu'il faut pour que, grosso modo, Quand on est arrivé au bout du processus ou des processus, parce qu'on a plusieurs pour entrer en contact sur Allville, on a une garantie systématique d'authenticité et de confidentialité, garantie mathématique, cryptomatique. Ça, à ma connaissance, on va dire à un autre niveau, il n'y en a pas d'autre.

**Léna** [28:24]: Ok. Et c'est clair. Quand vous démarrez globalement entre 2017 et 2019, vous démarrez sans levée de fonds. Comment vous avez financé tout le début du projet ?

**Thomas Baignères** [28:40]: Je crois que j'avais vendu ma voiture. Enfin, je ne crois pas. Ce que j'ai fait, alors il y a un écosystème en France qui permet de démarrer des startups, les démarrer en France, je pense qu'il y a vraiment tout ce qu'il faut. Donc déjà, on a eu une chance incroyable, c'est qu'on a pu être incubé chez Agora 9, qui est un incubateur à Paris, qui a incubé énormément de startups très deep tech pour les aider en gros à passer d'un stade où... On est chercheur, on a une technologie de fou, on se dit que ça va forcément intéresser quelqu'un, ce qui est très naïf, mais ce qui est assez naturel en fait comme démarche. Et comment on passe de ça à une entreprise commerciale qui a un produit qui intéresse des gens. Et ils font un travail absolument exceptionnel. Mais il y a peu de startups qui arrivent à intégrer ça parce qu'il faut déjà avoir une vraie techno, deep tech. La plupart du temps, c'est des universités. Qui ont, via un professeur, élaboré une technologie pendant des années. Et tout d'un coup, ça peut se transformer en produit. Ils ont une idée. Et nous, on arrive d'une boîte privée. Donc, c'est plus rare, en fait, d'intégrer ce genre de milieu-là. Mais le passé qu'on avait et un certain nombre de bonnes histoires qu'on pourrait raconter. Font qu'on a pu intégrer.

**Léna** [29:53]: Ils mettent quoi à disposition des personnes qui arrivent avec cette techno ?

**Thomas Baignères** [29:57]: C'est important parce que travailler de chez soi, ça ne marche pas. Il faut se voir, il faut arriver le matin à 8h, repartir à point d'heure et pouvoir se parler pour être le plus efficace possible. Et du conseil. Des gens qui vous encadrent, qui vous aident à vous poser les bonnes questions, vous parlent de tout ce que vous ne savez pas, que vous ne savez pas. D'accord. Ça semble bête à dire, mais il y a une liste considérable de choses qu'il est très important de se poser dès le départ comme question. Faire un pacte d'associés qui tient la route.

**Léna** [30:27]: Toutes les questions juridiques, fiscales, comptables.

**Thomas Baignères** [30:31]: Au moins que toutes les cases soient checkées pour qu'on ne se retrouve pas dans une situation catastrophique 5-6 ans plus tard. On part vraiment de mettre dans la bonne direction tout de suite avec des gens dont c'est le métier et qui sont par ailleurs en plus très sympas. Ils viennent vous parler au café quand ça ne va pas aussi.

**Léna** [30:46]: Est-ce que c'est aussi un incubateur qui permet de te connecter avec des gens de ton écosystème ou là, eux, ils sont vraiment dans créer des fondateurs, peu importe l'industrie ?

**Thomas Baignères** [30:56]: Peu importe l'industrie. Ils sont très deep tech. Nous, on avait de la chance. C'est une chance, mais on était déjà vieux. On avait de l'expérience. Les gens, on les connaissait déjà. Le milieu de la cryptographie, c'est un milieu qu'on connaissait déjà très bien. Et puis après, le milieu de la cybersécurité, on a appris à le connaître en faisant des salons, en faisant connaître le produit.

**Léna** [31:19]: Ok. Donc, si on rentre un peu plus maintenant dans ce que fait Olvid techniquement, tu as bien expliqué la différence entre les deux grosses briques, chiffrement et authentification, qui sont les deux autant importantes l'une que l'autre et nécessaires. Comment était le marché en 2019-2020, justement de la messagerie, quand vous vous êtes lancé ?

**Thomas Baignères** [31:48]: Ah bon, on l'a fait beaucoup rire. On l'a vraiment fait beaucoup rire. On a une expérience comme ça. Je crois que c'est le premier salon qu'on a fait avec Cédric. Donc, je m'étais acheté mon petit costume, mes petites chaussures, voilà. Et puis, on va au Forum international de la cybersécurité à Lille. Le FIC. Le fameux FIC. Et là, je ne sais plus quelle année c'était. Je crois que c'était 2019. Et on n'a pas de stand. On y va juste pour se faire connaître. Lui, il m'apprend que oui, on peut aller brutalement parler aux gens et leur dire voilà, bonjour, on a quasiment 40 piges et on va lancer une grande messagerie pour concurrencer WhatsApp. Il fallait voir la tête des gens à qui on a parlé. S'ils n'étaient pas morts de rire, ils étaient au moins amusés. On ne sait pas comment dire les choses. Ils sont bien foutus de notre gueule. Et quelque part, ils avaient raison. Ça n'avait aucun sens.

**Léna** [32:38]: Le pari, en fait, il n'est pas non plus... Enfin, il est ambitieux, mais il n'est pas non plus complètement sorti du chapeau.

**Thomas Baignères** [32:45]: Le truc, c'est qu'on arrive en disant, et ce qui va faire la différence, c'est la sécurité. Et à cette époque-là, et c'est beaucoup moins vrai aujourd'hui, mais à cette époque-là, on nous disait, tout le monde s'en fout. Tout le monde s'en fout. Parce que, quand bien même ce que vous dites est vrai, parce qu'à l'époque, en plus, ils n'avaient aucune espèce de garantie, qu'on n'était pas juste des charlots, qu'on n'affabulait pas. Enfin, je veux dire, c'était compliqué. Quand bien même ce serait vrai, réussir à le faire comprendre, mais vous en arrivez pour des années. Alors ça, ils avaient raison, c'est long. Mais ça compte, parce que quand la sécurité apporte réellement quelque chose qui est beau, quand je fais le pitch grand public, je parle moins de chiffrement, je parle plus de... Pas de données personnelles. C'est-à-dire que pour la première fois, vous avez une messagerie privée, si vous ne l'aimez pas, vous la désinstallez, pas besoin de nous contacter pour supprimer votre compte, il n'y a rien qui reste. Vous avez une liberté absolue. Quand vous parlez de liberté, tout d'un coup, ça marche mieux aussi. Parce que c'est vrai. En fait, ce qu'on a fait, c'est ça. C'est de rendre sa liberté à l'utilisateur et de le respecter. Toutes ces choses-là font que, quelque part, il y a un discours marketing qui s'est créé un peu après, mais qui a fait qu'on a été entendus à différents niveaux, à la fois par des experts techniques qui se sont dit « mais il y a vraiment un truc, en fait, ils ont raison, ils ont créé quelque chose ». Et puis même à un niveau plus grand public, des gens qui se sont dit « mais c'est exactement ce qu'il me faut, c'est gratuit, vraiment gratuit, il n'y a pas de données personnelles qui... » Pour une fois, ce n'est pas nous le produit. Et tout d'un coup, je ne peux pas me faire contacter par n'importe qui, chose qui arrive tout le temps sur les autres messageries. Je peux installer ça sur le téléphone de mes enfants, qui ont un téléphone bien trop tôt, mais on sait tous, tous les parents, j'en ai trois des enfants, c'est hyper dur de lutter contre cette espèce de pression sociale qui fait qu'on sait qu'on leur a donné un téléphone trop tôt, mais on est trop à avoir craqué. Je suis le premier. Au moins, on peut leur mettre dans les mains une application qui les protège. Toutes ces choses-là font que... Progressivement, on construit un produit qui sert vraiment l'utilisateur final et qu'on peut expliquer de manière aussi simple que possible.

**Léna** [34:35]: On va revenir juste après sur ton modèle gratuit, ton modèle freemium et les modèles plutôt dédiés aux entreprises. Mais juste si on finit sur la techno d'Olvid, globalement, les données transitent quand même par des serveurs, mais les serveurs ne conservent rien.

**Thomas Baignères** [34:53]: Alors, ils ne conservent rien, mais ça, je peux le dire, mais tu pourrais ne pas me croire.

**Léna** [34:57]: Oui, comment tu le prouves ?

**Thomas Baignères** [34:59]: Comment le prouver ? Et quelque part, à partir du moment où les serveurs, on les outsource dans un data center qu'on ne maîtrise pas, je crois sur parole ceux qui me disent que les données sont supprimées. Donc en fait, de nouveau, pour être cohérent avec ce que je disais tout à l'heure, Alors oui, le code que nous, on a créé sur le serveur, qui est open source d'ailleurs, mais ça aussi, on pourrait revenir à l'intérêt de l'open source pour un serveur, mais oui, on a fait ce qu'il faut pour que ce soit supprimé, ne serait-ce que parce que ça nous coûte moins cher de ne pas conserver des données qui ne servent à rien, donc c'est aussi naturel, mais ce n'est pas ça. Qui protège l'utilisateur. Ce qui protège l'utilisateur, c'est de la cryptographie. Et la cryptographie, elle tourne, si j'ose dire, où ? Dans son appareil et l'appareil du destinataire. C'est-à-dire que dans le modèle de sécurité, comme on appelle ça dans le jargon de cryptologue, on considère, au moment où on est en train de se parler, que notre serveur est piraté. C'est-à-dire qu'on considère que c'est un adversaire. On ne lui fait pas confiance, genre pas du tout.

**Léna** [35:51]: Oui, c'est le constat de base.

**Thomas Baignères** [35:52]: C'est le constat de base. En fait, c'est exactement, quand on se connecte à un site web, donc on oublie le vide de seconde, quand on se connecte à un site web pour faire un achat, en réalité, entre ton ordinateur ou ton tel... Tout à fait, on reste calme.

**Léna** [36:01]: Non, mais Olvid, en tout cas, passe...

**Thomas Baignères** [36:02]: Et le serveur en question, il y a toutes sortes de choses. Et on peut en prendre... Il y a un réseau avec des routeurs qui sont quelque part des mini-ordinateurs. Les réseaux sociaux font que parfois, on peut en prendre plein la figure à titre personnel. On ne se demande absolument pas de quelle nationalité ils sont, où est-ce qu'ils se trouvent, etc. Et on peut être, je pense, qui on veut quand on n'est pas prêt. Ne serait-ce que parce qu'en fait, le trajet que les différents paquets peuvent parcourir pour atteindre le site, elle peut varier d'une seconde à l'autre. Et à l'époque, je ne l'étais pas. Ça peut être compliqué à vivre. Donc, moi, ce n'est pas une période que j'ai particulièrement appréciée, alors que c'est probablement celle qui a un des points d'inflexion les plus importants de la boîte vers le haut. Bref, on ne se pose pas cette question-là. Pourquoi ? Parce qu'on a des protocoles cryptographiques comme TLS. Donc, c'est paradoxal. Qui permettent de s'assurer qu'on sait à qui on parle. Oui, bien sûr. Mais voilà, c'est le genre de choses que j'ai appris à gérer depuis. Et nous, on a fait exactement la même chose, mais entre deux personnes.

**Léna** [36:31]: Intéressant.

**Thomas Baignères** [36:32]: Donc, ce n'est pas une personne et un serveur, c'est une personne et une autre.

**Léna** [36:33]: C'est intéressant quand on prend des rôles, parfois malgré nous, mais qui peuvent apporter beaucoup dans un développement perso.

**Thomas Baignères** [36:34]: On a fait exactement ça. Donc, en fait, ce n'est pas une idée nouvelle, quelque part. Les protocoles le sont, parce que les protocoles entre clients, serveurs, ils existaient déjà, mais entre deux personnes, c'était une autre paire de manches. Ça, j'ai eu de la chance. Et je pense qu'on n'a pas assez de boîtes en France où les techs sont à la tête de la boîte. Mais c'est la même idée, en fait.

**Léna** [36:49]: Justement, vu que tu me tends cette perche, l'intérêt d'un serveur open source dans le cadre d'Olvid, et même plus globalement pour toi, c'est quoi ?

**Thomas Baignères** [36:49]: C'est une condition nécessaire, mais en France, on a très souvent tendance à dire qu'il ne faut surtout pas que ce soit un tech parce qu'il ne sera pas capable de comprendre le marketing, parce qu'il ne comprendra pas le business dev.

**Léna** [36:58]: Si on reste un peu dans la technique.

**Thomas Baignères** [36:59]: Si j'étais... C'est complètement faux. Honnêtement, si j'avais que trois secondes pour répondre, je pense que c'est nul. Il suffit de faire ce que j'ai dit tout à l'heure, c'est de faire confiance à des gens qui vont venir vous expliquer que non, on ne peut pas juste tout colorer en open source et que tout soit gratuit, parce que sinon, à un moment donné, il va y avoir un problème de revenus, ou alors il faut trouver le modèle économique qui tourne autour.

**Léna** [37:05]: Tu as plus de secondes.

**Thomas Baignères** [37:07]: Oui, je vais en prendre plus. Mais si j'en avais que trois, je dirais que les nuls. Ça n'a aucune espèce d'intérêt. Alors, ça en a un parce que c'est toujours intéressant de mettre du code open source. Mais bref, il y a une certaine réalité qu'on n'a effectivement pas envie d'entendre, mais qu'il faut être capable d'écouter. Mais on ne parle pas de sécurité. On peut dire, imaginons que quelqu'un d'autre ait envie de se dire, OK, comment ils ont pu faire telle ou telle chose parce que lui-même veut des...

**Léna** [37:19]: Oui, bien sûr. Et puis, les techs ne vivent pas non plus dans des grottes et ont des consciences aussi des enjeux business qui peuvent entourer une entreprise.

**Thomas Baignères** [37:21]: On a envie de partager du code. Quand on en est fier et qu'il a marché, qu'il a été capable de passer à l'échelle, c'est toujours intéressant de dire, regardez comment on l'a fait pour que le prochain, en fait, il ne se plante pas, il ait des possibilités de faire quelque chose de son côté.

**Léna** [37:30]: Et c'est vrai que cette double casquette, elle est finalement hyper intéressante.

**Thomas Baignères** [37:35]: Et puis, elle a un avantage, c'est que quand on intervient, la plupart du temps, en tout cas, autant que faire se peut, on sait ce qu'on raconte. Pour ces raisons-là, je pense que c'est intéressant. Après, en termes de sécurité, qu'est-ce qui te garantit que le code qu'on a sorti en open source, c'est bien celui qui tourne ?

**Léna** [37:41]: Bien sûr.

**Thomas Baignères** [37:42]: Et on sait qu'on ne pourra pas au moins être repris sur des éléments qui sont fondamentaux. Rien. Voilà. Et je ne peux pas le prouver. Et sur toute la partie, l'articulation entre le marketing et la tech, je pense qu'il est fondamental que quand on dit quelque chose, Si je pouvais, je le ferais. Il n'y a pas de problème. Parce qu'on n'a aucun... C'est dans notre intérêt, en fait, puisque c'est ça, notre marque de fabrique, de dire, voilà, on peut prouver que les choses sont vraies, etc. ce soit soutenu par une technologie qui est en cohérence absolue avec le message marketing. Qu'est-ce qui prouve que sur un serveur, le code qui a été publié est bien celui qui tourne ? Voilà, on a, par exemple, cette discussion, je vois, extrêmement récente sur... Toujours. C'est une question de transparence et d'honnêteté. Elle sera récente au moment où on passera le podcast, mais sur Twitter, où visiblement, notre ami Elon, qu'on va citer au moins deux fois, a promis qu'il publierait le code source de la façon dont les Twitch, quand il va les appeler comme ça, sont sélectionnés. Et dans ce qu'on fait en particulier, je pense que c'est crucial. On fait une messagerie grand public, quelque part. Les prétentions de sécurité, elles doivent être claires. On doit les expliquer de la manière la plus simple qui soit, sans être simpliste, sans être menteur. Qu'est-ce qui dit que c'est ça qui tourne ? Pour ça, c'est bien de comprendre vraiment les fondements pour être capable de répondre à toutes les questions qu'ils peuvent me poser dessus, par exemple.

**Léna** [38:21]: Oui, bien sûr.

**Thomas Baignères** [38:21]: Et je ne pense pas qu'il ait résolu le problème. Il a résolu plein de problèmes. Il en a créé plein d'autres aussi. Mais bref, on a toujours ce problème-là. J'espère.

**Léna** [38:27]: Je pense que ça devrait aller.

**Thomas Baignères** [38:29]: Et c'est la raison pour laquelle on l'a sorti si tard.

**Léna** [38:29]: Mais oui, et ça, tu as beaucoup adapté ton discours au fil des années, parce qu'en fonction de qui tu as en face de toi, si tu as un autre cryptologue, par exemple, en face de toi, VS quelqu'un comme Média Grand Public, si je puis dire,

**Thomas Baignères** [38:31]: Notre code de serveur n'est open source que depuis très peu de temps. C'est une des raisons. C'est qu'on disait, on était convaincus qu'on arriverait à faire comprendre à tout le monde. Qu'on s'en fout en fait de ce code. Pour la sécurité, on s'en fout. Ce n'est pas le sujet. Bon, on n'a pas hyper bien réussi.

**Léna** [38:44]: tu es capable d'aller dans un niveau de taille hyper précis.

**Thomas Baignères** [38:46]: Aussi parce que je pense qu'on a énormément de détracteurs qui sont de très mauvaise foi, pour être honnête, qui nous assassinent sur les réseaux régulièrement. Je ne sais pas si j'en suis capable, mais en tout cas, oui. J'en suis plus capable maintenant qu'en 2019, quand je faisais mes pitchs. Il suffit de regarder à chaque fois qu'on fait un poste, de quelque nature que ce soit, pour dire quoi que ce soit. Parfois, je faisais des pitchs grand public à l'époque, parce qu'on est dans des accélérateurs. Il y a toujours quelqu'un pour dire, et alors, vos serveurs qui sont chez AWS, et je sais qu'il va me poser la question, comment ça se passe ? On était chez Agoranoff et ils nous ont fait faire des pitchs. Banque Postale qui nous a fait faire je ne sais combien de dizaines de pitchs. Et les pitchs se terminaient à l'époque un peu toujours de la même façon, où les gens venaient me voir en disant c'était génial, merci, j'ai appris plein de trucs. C'est génial. Ils ne lisent rien. Ils ont un truc en tête et ils reviennent dessus. Donc je n'ai pas tout compris. Ils martèlent le truc. Mais vous avez l'air super fort.

**Léna** [39:10]: Des détracteurs, c'est des particuliers ou tu penses que c'est des entreprises derrière ?

**Thomas Baignères** [39:12]: Bon, ça ne suffit pas, il va falloir faire mieux que ça. Donc on a effectivement travaillé.

**Léna** [39:16]: Tu as travaillé sur le discours.

**Thomas Baignères** [39:17]: J'y réfléchis assez peu. Effectivement, le discours. Je constate juste à chaque fois, je trouve ça un petit peu désolant. Mais en fait, il est différent aujourd'hui en fonction des gens qui vont s'adresser. Je me dis, mais à quoi ça vous sert ? Il y a quand même un truc, c'est un autre conseil que je donne. Et si c'est un cryptologue, j'envoie Mathieu. C'est fini. Après, je ne sais pas s'il est bon à suivre, mais c'est en tout cas celui qu'on s'applique. Les trucs trop techniques maintenant. Je fais le CTO. On s'en fout. Je pense que la meilleure façon de réussir, ce n'est pas d'aller détruire son adversaire, c'est de faire un produit qui marche, que les gens sont heureux d'utiliser.

**Léna** [39:29]: Ok. Olvid, c'est l'anagramme de vidéo ?

**Thomas Baignères** [39:33]: Non, c'est la même racine que Olvidal en espagnol. Donc c'est le droit à l'oubli. Et c'est déjà bien assez compliqué comme ça pour être obnubilé en permanence par ce que font les autres. L'idée, c'est que quand quelque chose est publié sur Internet, et moi je pense toujours, quand je dis ça, aux réseaux sociaux, où nos enfants postent des photos, des messages, toutes sortes de choses,

**Léna** [39:43]: Ça demande trop d'énergie. Et en fait, tu vas être concentré sur un ou deux détracteurs quand tu as des utilisateurs qui sont fondamentalement très contents de ta solution.

**Thomas Baignères** [39:50]: qui font les mêmes bêtises quelque part que celles que moi j'ai pu faire à l'époque, sauf que moi j'avais une chance incroyable, c'est que tout ça n'existait pas.

**Léna** [39:56]: Et c'est eux sur lesquels il faut se concentrer, pas sur les détracteurs, qui ne l'ont sûrement jamais vu et jamais utilisé.

**Thomas Baignères** [39:57]: Ce qui fait que toutes les bêtises que j'ai pu faire, à part moi, je pense que tout le monde les a oubliées.

**Léna** [40:01]: Donc, oui.

**Thomas Baignères** [40:02]: Et c'est bien, c'est très bien.

**Léna** [40:03]: Oui, puisque on ouvre la parenthèse AWS.

**Thomas Baignères** [40:04]: Le droit à l'oubli est fondamental pour avoir le droit d'exister, de s'exprimer à une époque de la vie, surtout cette époque-là, où on a besoin de trouver ses marques.

**Léna** [40:06]: Je me suis tiré une balle dans le pied. Non, mais moi, j'ai fait mes devoirs parce que je sais que récemment, là, vous êtes en train de migrer sur du cloud souverain.

**Thomas Baignères** [40:13]: Et trouver ses marques, c'est forcément faire des erreurs.

**Léna** [40:14]: Oui, c'est Clever Cloud en particulier. Clever Cloud en particulier.

**Thomas Baignères** [40:16]: Et je frissonne à l'idée que ces erreurs qu'ils font aujourd'hui leur retombent en pleine figure dans 10 ans quand ils vont chercher un job, parce que l'Internet a une mémoire monumentale.

**Léna** [40:18]: Mais historiquement, donc, quand... En 2023, en effet, Élysée Bitborn sort une directive qui somme les ministres et globalement tout Matignon de passer sur le vide.

**Thomas Baignères** [40:26]: Et ce droit à l'oubli, il n'existe que d'une seule façon, c'est que le seul moyen de le garantir sur Internet, c'est de ne pas donner de données.

**Léna** [40:30]: Évidemment, il y en a qui creusent et qui se rendent compte que vous êtes hébergé chez AWS et il y a aussi un actionnaire qui est luxembourgeois, ce qui n'est pas forcément incompatible.

**Thomas Baignères** [40:34]: C'est le seul moyen. Parce que demander à des boîtes comme Meta, est-ce que vous pourriez supprimer mon compte ? Il est français, il habite en Suisse, il a une boîte au Luxembourg. Je ne dis pas qu'ils ne font pas le travail en améconscience, mais est-ce que vraiment, à quel moment on a la certitude absolue, scientifique, technique, que les choses ont été faites, qu'il n'y a pas un...

**Léna** [40:41]: Oui, bon, voilà.

**Thomas Baignères** [40:42]: Désolé, la Suisse est un pays formidable, je suis à moitié suisse. Je recommande à tous ceux qui pensent que c'est loin. C'est l'Europe de toute façon.

**Léna** [40:49]: Donc en soi, moi, ça ne me choque pas quand on construit un produit en France, qu'on se repose sur les pays frontaliers, évidemment, et même sur les pays de l'Union européenne.

**Thomas Baignères** [40:50]: Une sauvegarde, un backup quelque part, qui pourrait ressurgir, ou des gens qui ont copié la photo, indépendamment de la bonne volonté ou de la mauvaise volonté de Meta. Je prends Meta en exemple, parce qu'il est plus connu que tous, mais c'est un type qui va l'aider.

**Léna** [41:00]: Oui, à quel point c'est compliqué aussi de communiquer avec ces plateformes-là, aussi en tant que citoyen, et d'aller au bout du process, de leur demander d'oublier certaines informations, certaines données. Mais donc oui, vous vous faites globalement un peu massacrer sur ce sujet-là. Comment vous avez réagi à l'époque ? Est-ce que ça a influé justement le fait qu'aujourd'hui, vous êtes chez CleverCloud ? C'est très dissuasif.

**Thomas Baignères** [41:15]: Alors, ça n'a pas influé, parce que c'était il y a longtemps, quelque part.

**Léna** [41:16]: Ok. Donc, en effet, moi, j'avais en tête que c'était plutôt l'anagramme de vidéo, mais je me demandais aussi, puisqu'il n'y a pas forcément de vidéo, en tout cas sur les premières versions, à quoi ça correspondait.

**Thomas Baignères** [41:17]: Enfin, en temps de start-up, c'était il y a très longtemps, en fait. Donc, ça n'a pas tellement influé, en fait, parce que le... Alors déjà, nous, on était au courant qu'on était chez AWS. Ce que j'avais trouvé malhonnête à l'époque, c'était que des journalistes avaient dit « on a découvert qu'ils sont chez AWS ».

**Léna** [41:29]: Donc, ok. Ça démarre en 2019. Donc, entre 2017 et 2019, globalement, c'était un peu les prémices du développement.

**Thomas Baignères** [41:33]: C'était écrit à sept endroits différents sur notre site Internet.

**Léna** [41:35]: Oui, tu ne l'as pas caché.

**Thomas Baignères** [41:36]: On ne l'a jamais planqué, on a toujours été transparent là-dessus.

**Léna** [41:38]: Comment vous êtes arrivé à une première version ?

**Thomas Baignères** [41:38]: Donc le côté « on a découvert qu'ils sont chez AWS », alors si découvrir, pour découvrir, il suffit d'aller sur, en gros, la homepage du site. Alors, il a fallu... Avant 2017, c'est essentiellement de la R&D. La homepage, j'exagère un petit peu, mais c'est la deuxième page du site. C'est du temps passé au tableau, des preuves de sécurité. Bon, il a bon dos, le mot découvrir. Un travail qui se rapproche vraiment beaucoup de ce qu'on faisait à l'époque. Donc ça, j'avais trouvé ça misérable. Oui, c'est malhonnête. On était chercheur en crypto. C'est malhonnête parce que ça laisse supposer qu'on a en plus essayé de planquer des trucs. Quand je dis à l'époque, on était chercheur, c'est pendant nos thèses de doctorat, où là où vraiment c'était... Ce qui n'était pas explicitement dit, mais honnêtement, si on lit entre les lignes, c'est ça qu'on comprend. On passait nos journées à faire de la recherche. Le temps de travail qu'on accordait à ce qui allait devenir Olvid, ça ressemblait à ça. Bon, bref. Et puis surtout, c'est vraiment à la portée de tout le monde de savoir où sont les serveurs. Il n'y a vraiment pas besoin d'avoir bien l'air dans des études en cyber pour être capable de le voir. Puis il y a eu deux ans, à partir du moment où on a eu une sorte de démonstrateur qui était codé en Python, absolument n'importe comment, en ligne de commande, on s'est dit, OK, là, on a quelque chose. Et de nouveau, l'argument technique était toujours le même. Donc, quelque part, ce qu'on a fait, ce qu'on fait dans ces cas-là, c'est de dire, OK, très bien, on a laissé passer un tout petit peu la vague, on a laissé passer 48 heures de massacre, et puis on s'est dit, on va répondre. On quitte CryptoExperts et on passe deux ans à coder les premiers clients iOS, donc pour Apple, Android. Donc, on a pris toutes les questions qu'on a vues sur les réseaux, on les a compilées, on s'est dit, OK, une par une, on va répondre point par point. Et ça, on est parti from scratch. On part de zéro ligne de code et on refait toute la stack technologique, donc réseau, chiffrement, même les interfaces. En disant, voilà, les réponses vous iront ou elles ne vous iront pas. C'est ce qu'on est capable de vous dire sur ces trucs-là. J'ai appris à coder des interfaces. Et ça a plutôt bien marché, en fait. On a absolument tout fait avec Mathieu. Lui, il a fait toute la partie Android. Parce qu'en tout cas, en 48 heures, je n'ai pas des pourcentages à donner parce qu'on n'avait pas les moyens de mesurer le truc, mais ça est vraiment très vite retombé. Plus la partie serveur. Moi, je me suis occupé de la partie iOS. Donc ça fait, à l'époque, quand on a sorti les premières versions, je ne sais plus, de l'ordre de 150 000 lignes de code, un truc comme ça.

**Léna** [42:49]: Oui, bien sûr.

**Thomas Baignères** [42:50]: Alors après, il y a des choses qui, régulièrement, je parlais des serveurs chez AWS, ça, on continue à le sortir à toutes les sauces. Chacune des versions.

**Léna** [42:53]: Et le constat de départ, c'est que, globalement, le chiffrement de bout en bout avec les acteurs existants sur le marché, donc WhatsApp, Signal, ne tenait pas ?

**Thomas Baignères** [42:56]: Et ça, je pense que c'est des intérêts qui sont... Très certainement divergents avec les nôtres qui s'amusent. À toujours remettre ces choses-là. Je pense que l'impact est assez faible. Alors, en fait, la sécurité, c'est deux choses. Je recommande à ces gens de gagner du temps et de bosser sur leurs propres solutions. C'est-à-dire que dans le message marketing, il y a étonnamment, tout le monde parle de chiffrement de bout en bout.

**Léna** [43:09]: Mais historiquement, qu'est-ce qui avait motivé ce choix techno ?

**Thomas Baignères** [43:10]: Et c'est en fait paradoxal, parce que quand on parle de chiffrement, on parle déjà de quelque chose de technique.

**Léna** [43:13]: Et si ça se trouve, vous ne vous êtes même pas posé la question parce qu'il fallait...

**Thomas Baignères** [43:14]: En réalité, si on prend un petit peu de recul et si on ne parlait pas de chiffrement, si ça n'avait pas été, on va dire, démocratisé par le marketing de WhatsApp ou de Signal, on ne parlerait pas de chiffrement, qui est vraiment quelque chose de très technique en cryptographie.

**Léna** [43:15]: On s'est posé la question.

**Thomas Baignères** [43:17]: On s'est posé la question. En fait, il faut vraiment revenir à l'origine des temps. Quand on commence à coder la partie serveur, on est en 2017. On parlerait peut-être de conversation privée. Honnêtement, à cette époque-là, et je dis bien à cette époque-là, sinon je vais me faire massacrer, aucun cloud européen n'est en termes de cloud, donc la couche logicielle au-dessus de la couche matérielle, n'est au niveau d'AWS. En fait, l'idée, ce que les gens se font comme idée, je pense, d'une conversation privée, ils se disent, on se met dans une pièce qui ressemble peut-être à celle-ci, on va peut-être enlever les micros, et on se parle. Et personne ne peut écouter. En fait, il n'y a pas un acteur au monde qui est au niveau d'AWS à cette époque-là. Donc, on sait à qui on parle. Pas un point. Et on sait que personne d'autre n'écoute.

**Léna** [43:44]: Ça fait sens.

**Thomas Baignères** [43:44]: C'est deux choses, ce que je viens de dire. Et nous, on dit, la sécurité, on la garantit par notre cryptographie, la disponibilité, elle est garantie par les meilleurs du monde. On sait à qui on parle, c'est l'authenticité de l'interlocuteur. Et on sait qu'il n'y a pas de micro, en l'occurrence, mauvais exemple, mais personne d'autre ne peut écouter. À cette époque-là, on ne sait pas comment les choses vont se passer. Donc, c'est deux aspects, l'authenticité et la confidentialité. Mais en tout cas, on sait un truc, c'est qu'une solution qui n'arrive pas, on envoie un message qui n'arrive pas de l'autre côté, vous êtes mort. C'est deux choses, la sécurité. La confidentialité, c'est le chiffrement. Indépendamment de la qualité, du chiffrement, de tout ça. Et tout le monde parle de ça. WhatsApp parle de ça, Signal parle de ça, tout le monde parle de ça. Les gens se disent, oui, mais mon message n'est jamais arrivé. Et ça, c'est de bout en bout. On vous désinstalle immédiatement. Et on pourra revenir à ce que ça veut dire après. Et s'il n'arrive pas dans les 300 millisecondes, en gros, on vous désinstalle à peu près aussi vite. Grosso modo, il n'y a pas un serveur quelque part qui joue de rôle dans la cryptographie. Donc, il faut juste quelque chose qui marche. Par contre, l'authentification, savoir à qui on parle, sur Signal, sur WhatsApp, sur plein de messageries qui font du chiffrement de bout en bout, l'authentification, elle, ne l'est pas du tout. Donc, au début, on se dit, il nous faut une couche de cloud qui nous permette d'avoir le moins de code possible à faire pour la partie serveur. Qui sera capable de passer à l'échelle tout seul. Et quand je dis tout seul, vraiment tout seul, j'ai un exemple à donner. Ça veut dire quoi concrètement ? Quand on entre en contact avec quelqu'un sur WhatsApp ou sur Signal, on rentre via un numéro de téléphone. Et ça, voilà, et il y a quand même, on rendra César, Mathieu, un dev qui, en plus de la version Android, du client Android, doit coder et maintenir toute l'infrastructure serveur. Notre application contacte un annuaire centralisé de la solution qui nous donne les clés, clés publiques du destinataire. On est deux. Et à un moment donné, on est obligé de simplifier la vie au maximum. Et cette clé publique du destinataire, on espère que c'est bien la clé publique du destinataire et pas une clé publique autre dont la clé privée s'est connue par un tiers.

**Léna** [44:41]: Oui, d'externaliser, bien sûr. La justification, en tout cas, elle fait sens.

**Thomas Baignères** [44:47]: Et en fait, il y a toutes sortes d'attaques qui sont basées sur cette idée simple que finalement, il y a un intermédiaire qui lui-même, cet annuaire dont je parlais, dépend d'autres intermédiaires, du réseau SMS.

**Léna** [44:48]: Et donc, 2017, entre-temps, l'écosystème européen s'est un peu développé en matière de cloud. Vous n'avez pas fait la migration petit à petit.

**Thomas Baignères** [44:59]: Bref, il y a toutes sortes d'intermédiaires qui font que l'authentification, elle, n'est pas de bout en bout.

**Léna** [45:00]: En tout cas, vous vous faites globalement un peu massacrer sur ce sujet-là.

**Thomas Baignères** [45:00]: Alors, on ne l'a pas fait complètement. Et en fait, on va faire mieux que ça. Et là, tout d'un coup, on se retrouve dans un modèle où, en fait, on n'est pas trop sûr de savoir à qui on parle. Parce que, une des raisons qui nous pousse aujourd'hui à... Enfin, ce n'est pas aujourd'hui, en fait.

**Léna** [45:07]: Comment vous avez réagi à l'époque ?

**Thomas Baignères** [45:08]: Technologiquement, on ne sait pas, en fait, à part en faisant confiance au tiers, à l'annuaire. Ce ne sont pas des choses qu'on prépare depuis un an et demi, deux ans.

**Léna** [45:10]: Est-ce que ça a influé, justement, le fait qu'aujourd'hui, vous êtes chez CleverCloud ?

**Thomas Baignères** [45:12]: On a dit qu'on faisait le travail, qu'on allait contacter... Donc, on ne sait pas trop à qui on parle. Par contre, on sait que c'est super chiffré vers cette personne-là. Alors, ça n'a pas influé, parce que c'était il y a longtemps, quelque part. Bref, des gens qui savent faire et Clever Cloud. Ça n'a aucun sens. Enfin, en temps de start-up, c'était il y a très longtemps, en fait. En fait, l'authentification est un préalable absolu à la confidentialité. Je dis toujours Clever, Clever, c'est pour Clever Cloud. Ces gens-là savent faire. Ils savent faire des choses que nous, on ne sait pas faire ou on ne veut pas faire de toute façon parce que c'est un métier en soi d'être capable de faire cette couche de cloud hyper résiliente, hyper stable, qui fasse que nous, on peut se dire, OK, on est tranquille. Nous, ce qu'on a fait, c'est de dire, ben voilà, Donc, ça n'a pas tellement influé, en fait, parce que le... L'idée, ça doit être de se protéger du réseau dans son intégralité, y compris de notre propre infrastructure serveur ou de toute infrastructure serveur, en fait. Alors déjà, nous, on était au courant qu'on était chez AWS. Ce que j'avais trouvé malhonnête à l'époque, c'était que des journalistes avaient dit « on a découvert qu'ils sont chez AWS ». Et on doit être capable de dire aux gens, voilà, si vous utilisez cette solution-là et que vous faites la démarche, vous suivez la démarche dans l'application, vous savez, scientifiquement, on peut vous prouver. S'il y a une partie de notre infrastructure chez eux, ça va marcher. C'était écrit à sept endroits différents sur notre site Internet. Donc, eux, ils savent faire ça.

**Léna** [45:35]: Oui, tu ne l'as pas caché.

**Thomas Baignères** [45:36]: On ne l'a jamais planqué, on a toujours été transparent là-dessus. Donc, ça fait un moment qu'on se connaît, ça fait un moment qu'on travaille ensemble. Donc le côté « on a découvert qu'ils sont chez AWS », alors si découvrir, pour découvrir, il suffit d'aller sur, en gros, la homepage du site. Il ne s'agit pas, in fine, de dire, on prendra tout ce qui est chez AWS et on va tout mettre chez CleverCloud. Que quand vous avez un message qui provient d'Alice, vous avez la garantie cryptographique que c'est Alice qui vous l'a envoyé et que personne d'autre qu'elle et vous ne pouvez le consulter. La homepage, j'exagère un petit peu, mais c'est la deuxième page du site. Pourquoi ce n'est pas ça qu'on fait ? Parce qu'on veut faire mieux que ça. En fait, si on y réfléchit, AWS, c'est souverain du point de vue des Américains. Bon, il a bon dos, le mot découvrir. C'est aussi bête que ça. Donc ça, j'avais trouvé ça misérable.

**Léna** [45:52]: Si on image vraiment gros smile pour que l'ensemble des auditeurs puissent comprendre, imaginons qu'on a un coffre-fort avec des informations.

**Thomas Baignères** [45:53]: Oui, c'est malhonnête. Et on a plein d'utilisateurs aux États-Unis, par exemple. C'est malhonnête parce que ça laisse supposer qu'on a en plus essayé de planquer des trucs. En fait, il faut faire mieux que ça. Ce qui n'était pas explicitement dit, mais honnêtement, si on lit entre les lignes, c'est ça qu'on comprend. Il faut dire plutôt que d'avoir une centralisation de l'endroit où transitent les messages, il faut être capable de faire du multi-serveur.

**Léna** [46:00]: Tu me dis si j'ai le cas parce que j'image beaucoup.

**Thomas Baignères** [46:02]: Bon, bref. Et puis surtout, c'est vraiment à la portée de tout le monde de savoir où sont les serveurs.

**Léna** [46:04]: On a un coffre-fort avec nos informations dedans, notre message.

**Thomas Baignères** [46:05]: Donc, en fait, d'avoir une infrastructure multi-cloud, comme on dit en interne. Il n'y a vraiment pas besoin d'avoir bien l'air dans des études en cyber pour être capable de le voir.

**Léna** [46:08]: Là, on est sûr que ce qu'il y a dans le coffre-fort, c'est sécurisé, puisque c'est fermé à double tour.

**Thomas Baignères** [46:09]: On voit l'idée, c'est de dire, il y en a aux US, il y en a en Asie, il y en a en Europe. Et de nouveau, l'argument technique était toujours le même.

**Léna** [46:13]: Il y a des clés dans tous les sens et des codes.

**Thomas Baignères** [46:13]: Et tu changes de provider cloud ? Donc, quelque part, ce qu'on a fait, ce qu'on fait dans ces cas-là, c'est de dire, OK, très bien, on a laissé passer un tout petit peu la vague, on a laissé passer 48 heures de massacre, et puis on s'est dit, on va répondre. Éventuellement, ce sera de la WS, peut-être avec une couche cloud, Clever Cloud sur de la WS, pour nos amis états-uniens.

**Léna** [46:15]: Par contre, le livreur qui va emmener ce coffre-fort à mon destinataire, on n'est pas sûr qu'il le dépose au bon destinataire, en fait.

**Thomas Baignères** [46:21]: En Europe, évidemment, on va passer sur de l'infrastructure souveraine au sens européen du terme. Ce qui ne serait pas un problème, parce que le coffre-fort, en fait, la question, c'est qui en a le code ? Donc, on a pris toutes les questions qu'on a vues sur les réseaux, on les a compilées, on s'est dit, OK, une par une, on va répondre point par point. L'idée, en fait, est de se dire, si à un moment donné, on a des types comme notre ami Donald Trump, on n'a que des amis, c'est formidable, se prend les pieds, par exemple, dans le cap d'AWS et dit, je vais éteindre l'infrastructure d'Olvid et on dirait, c'est pas grave, vos amis états-uniens, Qui est capable de l'ouvrir ? Si c'est le destinataire, il n'y a pas de problème. En fait, le problème, il est avant. C'est-à-dire que dans toutes les démonstrations, elles commencent exactement comme celles que tu viens de donner. En disant, voilà, les réponses vous iront ou elles ne vous iront pas. On dit, on a un coffre-fort, mais la question, c'est d'où il sort ? C'est ce qu'on est capable de vous dire sur ces trucs-là.

**Léna** [46:37]: Qui ? J'ai, moi, acheté un coffre-fort.

**Thomas Baignères** [46:38]: Et ça a plutôt bien marché, en fait. Parce qu'en tout cas, en 48 heures, je n'ai pas des pourcentages à donner parce qu'on n'avait pas les moyens de mesurer le truc, mais ça est vraiment très vite retombé. non plus accès à Olvid, ça marche moins bien. Tu l'as acheté. Si toi, tu l'as acheté, c'est-à-dire toi qui en connais le code, ton destinataire ne sera pas capable de l'ouvrir. Oui, mais ça n'impacte pas tous les clients. Mais ça n'impacte pas les utilisateurs européens. En réalité, c'est dans le sens que ça marche. Et finalement, dans l'idéal, je ne sais pas si on y arrivera, mais dans l'idéal, ce serait de permettre à chaque utilisateur de dire, j'ai le choix, moi je veux utiliser Olvid avec l'infra qui se trouve à Paris, à Madrid, à Berlin, à New York, j'en sais rien. C'est ton destinataire qui achète un coffre-fort et ce qu'il veut, c'est te le donner à toi pour que tu puisses mettre les informations que tu veux lui transmettre dedans.

**Léna** [46:49]: Oui, bien sûr.

**Thomas Baignères** [46:50]: Alors après, il y a des choses qui, régulièrement, je parlais des serveurs chez AWS, ça, on continue à le sortir à toutes les sauces. Donc, ton destinataire, il va faire livrer le coffre-fort. Et ça, je pense que c'est des intérêts qui sont... Et là, il y a ton livreur qui dit, tiens, voilà le coffre-fort, je te promets que c'est le bon, que c'est bien celui qui t'a été envoyé. Très certainement divergents avec les nôtres qui s'amusent, à toujours remettre ces choses-là. C'est vraiment ce vers quoi on veut arriver. Et avec des boîtes comme Clever, je pense qu'on est capable de faire ça. Je pense que l'impact est assez faible. C'est exactement là que se situe le problème. Je recommande à ces gens de gagner du temps et de bosser sur leurs propres solutions. Parce que s'il donne un coffre-fort dont il a le code, tu mets tes informations dedans, tu le fermes, et tu n'as pas moyen de savoir qui est capable de l'ouvrir.

**Léna** [47:06]: Intéressant. Clever, globalement, ils ont leurs serveurs en France principalement ? Mais historiquement, qu'est-ce qui avait motivé ce choix techno ?

**Thomas Baignères** [47:10]: Alors eux, ils sont capables. Alors ils ont des serveurs en France, mais ils sont capables de mettre cette couche de cloud sur de l'infrastructure souveraine au sens du pays où on va en fait.

**Léna** [47:13]: Et si ça se trouve, vous ne vous êtes même pas posé la question parce qu'il fallait...

**Thomas Baignères** [47:13]: C'est exactement ça le problème. Nous, ce qu'on fait, c'est qu'on donne la possibilité aux gens de s'assurer que les coffres-forts qu'ils ont proviennent bien de la personne qu'ils ont en tête.

**Léna** [47:15]: On s'est posé la question.

**Thomas Baignères** [47:17]: On s'est posé la question. En fait, il faut vraiment revenir à l'origine des temps. D'accord. Donc ils sont capables de se déplacer. Donc ils font de la vraie souveraineté, mais pas de la souveraineté juste au niveau, quand on se regarde dans notre propre nom, ils peuvent aller dans un pays et dire vous avez une infra,

**Léna** [47:22]: D'accord, c'est clair.

**Thomas Baignères** [47:23]: Quand on commence à coder la partie serveur, on est en 2017.

**Léna** [47:25]: Et donc, le parti pris chez Olvid, globalement, c'est d'avoir une solution sans annuaire.

**Thomas Baignères** [47:28]: Honnêtement, à cette époque-là, et je dis bien à cette époque-là, sinon je vais me faire massacrer, aucun cloud européen n'est en termes de cloud, donc la couche logicielle au-dessus de la couche matérielle, n'est au niveau d'AWS. voilà, nous on vous met la couche logicielle qui permet à votre infra d'être une super infra. C'est exactement ça. Parce que dès qu'il y a un annuaire, en fait, à quoi il sert ? Il sert justement à distribuer les coffres forts. Et il y a des boîtes comme nous, en fait, d'être capables, limite, de déployer une messagerie complètement souveraine pour un pays. Et puis, il y a un cercle vertueux, enlever l'annuaire, c'est qu'on n'a plus besoin de demander de données personnelles. En fait, il n'y a pas un acteur au monde qui est au niveau d'AWS à cette époque-là. Et quand on dit complètement souveraine, c'est qu'on leur donne les clés du camion. Pourquoi est-ce que des solutions comme Signal et WhatsApp les demandent ? Pas un point. C'est-à-dire qu'il y a une vraie honnêteté dans la démarche.

**Léna** [47:44]: Ça fait sens.

**Thomas Baignères** [47:44]: C'est parce que quand on veut entrer en contact avec quelqu'un, il faut bien à un moment donné qu'on dise avec qui. Et nous, on dit, la sécurité, on la garantit par notre cryptographie. C'est aussi ça qui a fait qu'on s'est très bien entendus.

**Léna** [47:48]: D'accord.

**Thomas Baignères** [47:48]: Donc, il faut un identifiant qui préexiste. La disponibilité, elle est garantie par les meilleurs du monde. Pour pouvoir dire à l'annuaire, en fait, j'aimerais le coffre-fort de ce numéro de téléphone-là.

**Léna** [47:51]: Si on bascule un peu sur le cycle de vente du produit Olvid, historiquement,

**Thomas Baignères** [47:53]: À cette époque-là, on ne sait pas comment les choses vont se passer. Voilà, dans une marche standard où tout va bien, un signal ou WhatsApp vont faire leur travail et vont donner le bon coffre-fort. Mais en tout cas, on sait un truc, c'est qu'une solution qui n'arrive pas, on envoie un message qui n'arrive pas de l'autre côté, vous êtes mort. Mais pour ça, il faut être capable de dire, toi, quand tu veux me contacter sur une de ces solutions, j'aimerais le coffre-fort de Thomas à qui correspond tel 06. Indépendamment de la qualité, du chiffrement, de tout ça.

**Léna** [48:02]: il y a eu combien de temps déjà entre le développement et le premier client d'Olvid ?

**Thomas Baignères** [48:05]: Les gens se disent, oui, mais mon message n'est jamais arrivé. On vous désinstalle immédiatement. Une éternité.

**Léna** [48:08]: Une éternité, ah ouais.

**Thomas Baignères** [48:09]: Alors c'est en fait, tel qu'on le voyait, c'était une éternité. Et s'il n'arrive pas dans les 300 millisecondes, en gros, on vous désinstalle à peu près aussi vite. Donc, il n'y a pas ça. Déjà, il y a eu une éternité parce qu'au début, on n'avait rien à vendre.

**Léna** [48:13]: Il n'y a pas ça.

**Thomas Baignères** [48:13]: Donc, il faut juste quelque chose qui marche.

**Léna** [48:14]: Et globalement, ça, ça a été le point structurant au début.

**Thomas Baignères** [48:15]: Donc, au début, on se dit, il nous faut une couche de cloud qui nous permette d'avoir le moins de code possible à faire pour la partie serveur. Quand on sort l'appli en 2019, il n'y a pas d'option payante. Et en gros, le marketing, si on peut l'appeler comme ça, c'est, ben voilà, vous avez une messagerie instantanée qui fait de la sécurité de bout en bout, donc chiffrement, authentification.

**Léna** [48:19]: C'est votre parti pris et vous avez tout construit autour de ça.

**Thomas Baignères** [48:21]: Qui sera capable de passer à l'échelle tout seul. Et quand je dis tout seul, vraiment tout seul, j'ai un exemple à donner.

**Léna** [48:24]: OK. Il n'y a aucune autre messagerie dans le monde qui fonctionne sur ce principe-là ou juste pas les grosses ?

**Thomas Baignères** [48:27]: Et ça, voilà, et il y a quand même, on rendra César, Mathieu, un dev qui, en plus de la version Android, du client Android, doit coder et maintenir toute l'infrastructure serveur. Il n'y a rien à vendre, c'est vraiment gratuit. Mais on s'est fait allumer. On s'est fait allumer parce qu'il y a des gens qui ont tout à fait raison de dire, mais ce n'est pas possible. Alors, pas les grosses. Il y en a forcément une quelque part, parce que des messageries, depuis le début de l'vide jusqu'à aujourd'hui, on en a vu arriver certaines, disparaître d'autres. Vous êtes à perte, là. Et en fait, la réponse, c'est bah ouais. On est deux. Et à un moment donné, on est obligé de simplifier la vie au maximum. On est à perte, mais on a besoin de se faire connaître.

**Léna** [48:41]: Oui, d'externaliser, bien sûr.

**Thomas Baignères** [48:42]: Il y en a tout le temps et je n'ai même pas la prétention de les connaître toutes. Bon, on est à perte. On avait 12 utilisateurs. Donc, ça ne coûtait pas bien cher. Parce qu'il y en a vraiment énormément.

**Léna** [48:45]: La justification, en tout cas, elle fait sens.

**Thomas Baignères** [48:46]: Mais oui, à ce moment-là, chaque utilisateur avait un coût et faisait décroître strictement le peu de fonds qu'on avait. Parfois, elles sont utilisées de manière hyper marginale, parce que c'est compliqué.

**Léna** [48:48]: Et donc, 2017, entre-temps, l'écosystème européen s'est un peu développé en matière de cloud.

**Thomas Baignères** [48:51]: Je ne pourrais pas me permettre de dire qu'il n'en existe pas. Il y a une messagerie relativement récente qui s'appelle SimpleX Chat. Mais il fallait absolument faire connaître cette chose-là. Donc, c'était un pari quelque part. Ce n'est pas énorme par rapport à tout le reste.

**Léna** [48:58]: Vous n'avez pas fait la migration petit à petit.

**Thomas Baignères** [48:58]: Rien à voir avec le réseau social de notre ami Elon. C'était quelque part évident qu'on arriverait un jour à construire quelque chose qui se vendrait.

**Léna** [49:00]: En tout cas, vous vous faites globalement un peu massacrer sur ce sujet-là.

**Thomas Baignères** [49:01]: Oui. Enfin, ami. Mais oui, au début, on n'avait absolument rien à vendre. Quoi qu'il en soit. Ce qui rendrait Cédric complètement dingue. Qui a un fonctionnement similaire, mais qui ne force pas, si j'ai bien lu leur protocole, qui ne force pas une réelle authentification des fameuses boîtes ou des fameux coffres dont tu parlais tout à l'heure.

**Léna** [49:07]: Comment vous avez réagi à l'époque ?

**Thomas Baignères** [49:09]: Mais voilà.

**Léna** [49:10]: Est-ce que ça a influé, justement, le fait qu'aujourd'hui, vous êtes chez CleverCloud ?

**Thomas Baignères** [49:10]: Et donc la première chose historiquement qu'on a faite et qu'on a vendue, c'est les appels. Et c'est un truc qui encore aujourd'hui, c'est la deuxième chose après AWS, sur laquelle on se fait allumer sur les réseaux tout le temps, c'est vous n'y arriverez jamais puisque vos appels, émettre un appel sur Olvid, un appel chiffré, c'est une option payante. Alors, ça n'a pas influé, parce que c'était il y a longtemps, quelque part. Enfin, en temps de start-up, c'était il y a très longtemps, en fait. C'est-à-dire qu'on a bien un coffre qui n'est pas passé par un tiers, en tout cas, pas par un annuaire centralisé. Donc, ça n'a pas tellement influé, en fait, parce que le... Mais on n'a pas une garantie cryptographique qu'il provient bien de la bonne personne. Alors déjà, nous, on était au courant qu'on était chez AWS. Là où c'est gratuit, j'insiste avec les guillemets sur gratuit, ce sont la plupart des solutions. Ce que j'avais trouvé malhonnête à l'époque, c'était que des journalistes avaient dit « on a découvert qu'ils sont chez AWS ». Mais ils sont sur un modèle néanmoins qui est similaire. Ils donnent la possibilité de faire ce qu'on fait, mais ils ne le forcent pas. Mais nous, ça a été historiquement ce qui nous a permis tout d'un coup de basculer d'un modèle purement gratuit à perte à un modèle qui commençait à générer du revenu. C'était écrit à sept endroits différents sur notre site Internet. Nous, on a fait ce qu'il faut pour que, grosso modo,

**Léna** [49:35]: Oui, tu ne l'as pas caché.

**Thomas Baignères** [49:36]: On ne l'a jamais planqué, on a toujours été transparent là-dessus. Quand on est arrivé au bout du processus ou des processus, parce qu'on a plusieurs pour entrer en contact sur Allville, on a une garantie systématique d'authenticité et de confidentialité. Donc le côté « on a découvert qu'ils sont chez AWS », alors si découvrir, pour découvrir, il suffit d'aller sur, en gros, la homepage du site.

**Léna** [49:42]: Et comment tu prices justement un appel ?

**Thomas Baignères** [49:46]: La homepage, j'exagère un petit peu, mais c'est la deuxième page du site. Si encore aujourd'hui je me pose la question. Garantie mathématique, enfin cryptomatique. Ça, à ma connaissance, on va dire à un autre niveau, il n'y en a pas d'autre. C'est compliqué parce qu'en fait, le pricing dépend beaucoup de la personne que tu as en face de toi. Bon, il a bon dos, le mot découvrir. Donc ça, j'avais trouvé ça misérable. Oui, c'est malhonnête.

**Léna** [49:54]: Ok.

**Thomas Baignères** [49:54]: C'est malhonnête parce que ça laisse supposer qu'on a en plus essayé de planquer des trucs.

**Léna** [49:55]: Et c'est clair.

**Thomas Baignères** [49:56]: Si je pouvais, je veux dire, ce serait gratuit pour les familles avec leurs enfants, parce que ce n'est pas là-dessus. Ce qui n'était pas explicitement dit, mais honnêtement, si on lit entre les lignes, c'est ça qu'on comprend.

**Léna** [49:59]: Quand vous démarrez globalement entre 2017 et 2019, vous démarrez sans levée de fonds.

**Thomas Baignères** [50:02]: Bon, bref. Et ça coûterait très, très cher pour ceux qui en ont absolument besoin, dont la vie dépend. Et puis surtout, c'est vraiment à la portée de tout le monde de savoir où sont les serveurs.

**Léna** [50:04]: Comment vous avez financé tout le début du projet ?

**Thomas Baignères** [50:06]: Il n'y a vraiment pas besoin d'avoir bien l'air dans des études en cyber pour être capable de le voir. Mais ce n'est pas possible de faire des choses comme ça. Je crois que j'avais vendu ma voiture. Et puis, quelque part, ce n'est pas forcément juste non plus. Et de nouveau, l'argument technique était toujours le même. Enfin, je ne crois pas. C'est hyper compliqué, honnêtement. Donc, quelque part, ce qu'on a fait, ce qu'on fait dans ces cas-là, c'est de dire, OK, très bien, on a laissé passer un tout petit peu la vague, on a laissé passer 48 heures de massacre, et puis on s'est dit, on va répondre. Ce que j'ai fait, alors il y a un écosystème en France qui permet de démarrer des startups, les démarrer. On s'est un peu aligné avec certaines offres semi-grands publics de cybersécurité. En France, je pense qu'il y a vraiment tout ce qu'il faut. Il y a eu beaucoup de doigts mouillés, en fait. Oui, bien sûr. Il n'y a pas de formule magique. Donc, on a pris toutes les questions qu'on a vues sur les réseaux, on les a compilées, on s'est dit, OK, une par une, on va répondre point par point.

**Léna** [50:26]: Et ça évolue encore aujourd'hui ?

**Thomas Baignères** [50:28]: Ça évolue, oui, mais parce que là, l'offre est beaucoup plus étoffée qu'à l'époque. En disant, voilà, les réponses vous iront ou elles ne vous iront pas. Il n'y a pas que les appels.

**Léna** [50:33]: Ok, donc juste si on reprend globalement sur comment vous êtes allé sur le marché vendre les différents produits.

**Thomas Baignères** [50:35]: C'est ce qu'on est capable de vous dire sur ces trucs-là. Et ça a plutôt bien marché, en fait.

**Léna** [50:40]: Donc, il y a une offre gratuite pour un citoyen lambda.

**Thomas Baignères** [50:41]: Parce qu'en tout cas, en 48 heures, je n'ai pas des pourcentages à donner parce qu'on n'avait pas les moyens de mesurer le truc, mais ça est vraiment très vite retombé. Ça s'installe. Ça s'installe. AllVit sur l'App Store, sur Google Play ou sur notre site web. Enfin, voilà.

**Léna** [50:49]: Oui, bien sûr.

**Thomas Baignères** [50:50]: Alors après, il y a des choses qui, régulièrement, je parlais des serveurs chez AWS, ça, on continue à le sortir à toutes les sauces. On l'installe, on l'utilise complètement gratuitement. Et j'insiste, c'est très important pour moi. C'est pour moi la seule application de messagerie réellement gratuite. Et ça, je pense que c'est des intérêts qui sont... Parce qu'il n'y a pas de données collectées. Très certainement divergents avec les nôtres qui s'amusent. Il n'y a pas de données collectées. Impossible.

**Léna** [51:01]: Ok.

**Thomas Baignères** [51:01]: À toujours remettre ces choses-là, je pense que l'impact est assez faible.

**Léna** [51:01]: Donc, ça, c'est gratuit. Il y a un modèle freemium où il y a certaines briques qui sont payantes.

**Thomas Baignères** [51:03]: Je recommande à ces gens de gagner du temps et de bosser sur leurs propres solutions. Tout à fait. Et les deux briques qui sont payantes, on va dire pour le grand public, c'est les appels et le multi-appareil.

**Léna** [51:09]: Mais historiquement, qu'est-ce qui avait motivé ce choix techno ? Et si ça se trouve, vous ne vous êtes même pas posé la question parce qu'il fallait...

**Thomas Baignères** [51:13]: La capacité d'entrer en contact avec quelqu'un sur son téléphone, son smartphone, d'arriver à la maison sur son PC ou son Mac, d'ouvrir le vide et on reprend la conversation là où on l'a laissé.

**Léna** [51:15]: On s'est posé la question.

**Thomas Baignères** [51:17]: On s'est posé la question. En fait, il faut vraiment revenir à l'origine des temps. Quand on commence à coder la partie serveur, on est en 2017. En fait, d'avoir cette fluidité-là sur deux, trois, quatre, cinq machines différentes. Honnêtement, à cette époque-là, et je dis bien à cette époque-là, sinon je vais me faire massacrer, aucun cloud européen n'est en termes de cloud, donc la couche logicielle au-dessus de la couche matérielle, n'est au niveau d'AWS.

**Léna** [51:28]: Oui, parce que là, tu as plusieurs appareils à authentifier, justement. Et une offre entreprise qui est le courreau des utilisateurs aujourd'hui ou pas ? Ou c'est réparti ?

**Thomas Baignères** [51:38]: Alors, ça a été... Quand on a lancé l'offre entreprise, c'est ça qui, tout d'un coup, nous a vraiment fait passer dans une autre catégorie en tant que boîte. En fait, il n'y a pas un acteur au monde qui est au niveau d'AWS à cette époque-là. Pas un point.

**Léna** [51:44]: Ça fait sens.

**Thomas Baignères** [51:45]: Et nous, on dit, la sécurité, on la garantit par notre cryptographie, la disponibilité, elle est garantie par les meilleurs du monde. Et en fait, les deux montent en parallèle, je dirais. En fait, il y a une chose étonnante qui se passe depuis un moment. À cette époque-là, on ne sait pas comment les choses vont se passer, mais en tout cas, on sait un truc, c'est qu'une solution qui n'arrive pas, on envoie un message, il n'arrive pas de l'autre côté, vous êtes mort. Il y a une chose qu'on n'avait jamais vraiment travaillée, c'est les achats in-app, comme on appelle ça, donc la possibilité d'acheter dans l'application des appels ou le multi-appareil. Parce qu'on s'était toujours dit, ça ne marchera jamais, le grand public n'achète pas ce genre de trucs. Indépendamment de la qualité, du chiffrement, de tout ça, les gens se disent, oui, mais mon message, il n'est jamais arrivé. On est très heureux qu'il utilise l'application gratuitement. On vous désinstalle immédiatement. Et les appels, tout ça. Et s'il n'arrive pas dans les 300 millisecondes, en gros, on vous désinstalle à peu près aussi vite. On les a retravaillés, on en a retravaillé le design, différentes choses, juste pour mettre les choses de manière moins naïve en avant. Donc, il faut juste quelque chose qui marche. Donc, au début, on se dit, il nous faut une couche de cloud qui nous permette d'avoir le moins de code possible à faire pour la partie serveur, qui sera capable de passer à l'échelle tout seul. Suite à des utilisateurs qui nous ont dit « Mais comment est-ce que je peux acheter une licence ? » On leur dit « Mais vous allez dans l'app et vous allez dans le 37e menu en haut à gauche. Et quand je dis tout seul, vraiment tout seul, j'ai un exemple à donner. » Et là, il y a un bouton « Acheter ». Ils disent « 37e menu ? Et ça, voilà, et il y a quand même... » Donc, on a fait ça correctement. On rendra César, Mathieu, un dev qui, en plus de la version Android, du client Android, doit coder et maintenir toute l'infrastructure serveur.

**Léna** [52:30]: En termes du X, ce n'était pas simple au début.

**Thomas Baignères** [52:34]: C'est gentil de le dire comme ça. Et donc, on a refait le travail. On est deux. Et ça a explosé dans un certain nombre de pays. Et à un moment donné, on est obligé de simplifier la vie au maximum.

**Léna** [52:41]: Oui, d'externaliser, bien sûr.

**Thomas Baignères** [52:41]: En France, pas vraiment, parce que c'est pas particulièrement.

**Léna** [52:45]: La justification, en tout cas, elle fait sens. De l'App Store, en France, globalement, les Français sont assez... Et donc, 2017, entre-temps, l'écosystème européen s'est un peu développé en matière de cloud. Ils ont beaucoup de mal à passer aux payants sur certaines applications ou même certains modules dans des applications, contrairement à d'autres cultures où, en fait, c'est logique et normal de payer pour des applications ou des services in-app, justement, Vous n'avez pas fait la migration petit à petit ? Alors, oui. Vous avez fait la migration petit à petit ? Alors, oui. Mais donc, oui, vous vous faites globalement un peu massacrer sur ce sujet-là. ce qui est moins le cas en France, et c'est culturel.

**Thomas Baignères** [53:07]: Je pense aussi qu'il y a un risque perçu.

**Léna** [53:07]: Comment vous avez réagi à l'époque ?

**Thomas Baignères** [53:09]: Parce que si on regarde les pays où ça a marché,

**Léna** [53:10]: Est-ce que ça a influé, justement, le fait qu'aujourd'hui, vous êtes chez CleverCloud ?

**Thomas Baignères** [53:11]: On peut éventuellement avoir des idées de pourquoi est-ce qu'ils ont besoin d'avoir des appels sécurisés. Alors, ça n'a pas influé, parce que c'était il y a longtemps, quelque part. Oui, bien sûr. Les États-Unis et Russie, pour dire les deux plus gros, où on est passé de quasiment zéro utilisateur à beaucoup plus. Enfin, en temps de start-up, c'était il y a très longtemps, en fait. Donc, ça n'a pas tellement influé, en fait, parce que le...

**Léna** [53:22]: C'est hyper intéressant qu'un de tes premiers marchés, ce soit les États-Unis.

**Thomas Baignères** [53:26]: Alors déjà, nous, on était au courant qu'on était chez AWS. Honnêtement, on était surpris. C'est-à-dire que quand on a vu la courbe de la progression... Ce que j'avais trouvé malhonnête à l'époque, c'était que des journalistes avaient dit « on a découvert qu'ils sont chez AWS ».

**Léna** [53:30]: Vous ne l'aviez pas anticipé.

**Thomas Baignères** [53:31]: Pas vraiment. Et je pense qu'on a deux commerciaux extraordinaires. C'était écrit à sept endroits différents sur notre site Internet. En plus de ceux qui sont vraiment engagés par Olvid, c'est notre ami Donald.

**Léna** [53:35]: Oui, tu ne l'as pas caché.

**Thomas Baignères** [53:36]: On ne l'a jamais planqué, on a toujours été transparent là-dessus. Donc le côté « on a découvert qu'ils sont chez AWS », alors si découvrir, pour découvrir, il suffit d'aller sur, en gros, la homepage du site. Voilà, et notre ami Marc, qui à chaque fois qu'il y a des nouvelles conditions générales pour WhatsApp, ou à chaque fois que M. La homepage, j'exagère un petit peu, mais c'est la deuxième page du site. Donald Trump fait quelque chose, en gros, les gens finissent par avoir un peu peur. Bon, il a bon dos, le mot découvrir. Donc ça, j'avais trouvé ça misérable. Et donc, globalement... Ils s'inquiètent, en fait, pour leur propre communication. Oui, c'est malhonnête. C'est malhonnête parce que ça laisse supposer qu'on a en plus essayé de planquer des trucs. Voilà, donc je pense que tous les acteurs sérieux de la cybersécurité, quelque part, profitent de ces deux commerciaux. Ce qui n'était pas explicitement dit, mais honnêtement, si on lit entre les lignes, c'est ça qu'on comprend.

**Léna** [54:01]: Mais globalement, ça a un peu explosé aux États-Unis depuis l'élection de Donald Trump.

**Thomas Baignères** [54:02]: Bon, bref. Et puis surtout, c'est vraiment à la portée de tout le monde de savoir où sont les serveurs. Il n'y a vraiment pas besoin d'avoir bien l'air dans des études en cyber pour être capable de le voir.

**Léna** [54:06]: Avant, c'était moins le cas. Oui, c'est sûr, ça fait sens.

**Thomas Baignères** [54:10]: Et de nouveau, l'argument technique était toujours le même.

**Léna** [54:10]: Ok, et donc ce modèle pour les entreprises est encore différent ?

**Thomas Baignères** [54:14]: Donc, quelque part, ce qu'on a fait, ce qu'on fait dans ces cas-là, c'est de dire, OK, très bien, on a laissé passer un tout petit peu la vague, on a laissé passer 48 heures de massacre, et puis on s'est dit, on va répondre. Oui, en fait, c'est le troisième. Celui-là, en fait, il nous permet... Déjà, pour comprendre le truc, pour revenir au fondement de le vide, il y a une chose qui frappe tout de suite quand on utilise l'application, c'est qu'entrer en contact avec quelqu'un, c'est très différent que sur les autres applis. Donc, on a pris toutes les questions qu'on a vues sur les réseaux, on les a compilées, on s'est dit, OK, une par une, on va répondre point par point. En disant, voilà, les réponses vous iront ou elles ne vous iront pas. Sur les autres applis, tout est automatique. Ça marche tout seul. C'est ce qu'on est capable de vous dire sur ces trucs-là.

**Léna** [54:36]: Tu rentres juste ton numéro.

**Thomas Baignères** [54:37]: On rentre un numéro, on partage son carnet d'adresse, donc au passage, des données perso de gens qui n'ont pas forcément accepté qu'on les partage, mais soit c'est comme ça que ça fonctionne, c'est foutu. Et ça a plutôt bien marché, en fait. Parce qu'en tout cas, en 48 heures, je n'ai pas des pourcentages à donner parce qu'on n'avait pas les moyens de mesurer le truc, mais ça est vraiment très vite retombé. Et après, ça marche tout seul parce qu'il y a en fait cet annuaire qui joue le rôle d'intermédiaire et qui présente les gens les uns aux autres.

**Léna** [54:49]: Oui, bien sûr.

**Thomas Baignères** [54:50]: Alors après, il y a des choses qui, régulièrement, je parlais des serveurs chez AWS, ça, on continue à le sortir à toutes les sauces. C'est à la fois une faille de sécurité et un phénomène de viralité que certains trouvent pratique, que d'autres, comme moi, trouvent détestable. Et ça, je pense que c'est des intérêts qui sont... Très certainement divergents avec les nôtres qui s'amusent. Je déteste l'idée que j'ai besoin de personnes pour savoir à qui j'ai besoin de parler. À toujours remettre ces choses-là, je pense que l'impact est assez faible. Je recommande à ces gens de gagner du temps et de bosser sur leurs propres solutions. Sur AllVit, c'est très différent. Quand on lance l'application, on n'a pas de contact.

**Léna** [55:09]: Mais historiquement, qu'est-ce qui avait motivé ce choix techno ?

**Thomas Baignères** [55:10]: Ce n'est pas un bug, c'est une fonctionnalité. C'est pour ça qu'on appelle ça une messagerie privée.

**Léna** [55:13]: Et si ça se trouve, vous ne vous êtes même pas posé la question parce qu'il fallait...

**Thomas Baignères** [55:13]: C'est-à-dire qu'on donne à l'utilisateur le moyen de dire « moi j'ai envie de parler à telle personne que j'ai potentiellement en face de moi à ce moment-là, ça prend 3 secondes d'entrer en contact, pas besoin même de connaître son numéro de téléphone à la personne en question,

**Léna** [55:15]: On s'est posé la question.

**Thomas Baignères** [55:17]: On s'est posé la question. En fait, il faut vraiment revenir à l'origine des temps. Quand on commence à coder la partie serveur, on est en 2017. d'entrer en contact en 3 secondes en faisant par exemple un double scan de code QR en se montrant les applications. Honnêtement, à cette époque-là, et je dis bien à cette époque-là, sinon je vais me faire massacrer, aucun cloud européen n'est en termes de cloud, donc la couche logicielle au-dessus de la couche matérielle, n'est au niveau d'AWS. Une fois qu'on a fait ça, après ça marche tout seul. Donc là, rentrer en contact, c'est simple. Mais il y a surtout un truc, c'est que c'est hyper simple de ne pas rentrer en contact avec quelqu'un. C'est-à-dire que, j'entends par là, quand on installe une application comme Telegram, par exemple, aujourd'hui, qu'on rentre son numéro de téléphone, quand bien même on n'entre pas le carnet d'adresse, on ne donne pas accès à Telegram à son carnet d'adresse, En fait, il n'y a pas un acteur au monde qui est au niveau d'AWS à cette époque-là. Pas un point. Et nous, on dit, la sécurité, on la garantit par notre cryptographie, la disponibilité, elle est garantie par les meilleurs du monde. Tout d'un coup, on a plein de gens qui disent « Hey, mais tu es en train d'essayer Telegram. » Pourquoi ? Parce qu'eux, ils ont partagé ton numéro avec Telegram. À cette époque-là, on ne sait pas comment les choses vont se passer, mais en tout cas, on sait un truc, c'est qu'une solution qui n'arrive pas, on envoie un message, il n'arrive pas de l'autre côté, vous êtes mort. Et donc, toi, quand tu le rends, Telegram sait qu'en fait, tu pourrais être intéressé par telle personne. Donc, tu peux savoir. En fait, toute cette viralité-là, moi, mort et pile, je pense que c'est... Indépendamment de la qualité, du chiffrement, de tout ça, les gens se disent, oui, mais mon message, il n'est jamais arrivé. Ça peut être utile pour toutes sortes de choses.

**Léna** [56:05]: C'est pour que l'utilisateur aille sur l'application.

**Thomas Baignères** [56:07]: Exactement. On vous désinstalle immédiatement. Il reste qu'il soit sollicité en permanence, etc. Et s'il n'arrive pas dans les 300 millisecondes, en gros, on vous désinstalle à peu près aussi vite. Moi, je prône un monde où l'application est au service de l'humain et pas l'inverse. Donc, il faut juste quelque chose qui marche. Voilà.

**Léna** [56:14]: C'est absolument plus grand dans les thèmes.

**Thomas Baignères** [56:15]: Donc, au début, on se dit, il nous faut une couche de cloud qui nous permette d'avoir le moins de code possible à faire pour la partie serveur, qui sera capable de passer à l'échelle tout seul.

**Léna** [56:16]: Oui, mais à contre-courant globalement de ce que les GAFAM et tout autre mastodonte œuvrent et à développer des applications pour que justement on soit plutôt à son service.

**Thomas Baignères** [56:23]: Et quand je dis tout seul, vraiment tout seul, j'ai un exemple à donner. Et ça, voilà, et il y a quand même... On rendra César, Mathieu, un dev qui, en plus de la version Android, du client Android, doit coder et maintenir toute l'infrastructure serveur. Je ne sais pas si c'est tellement un contre-courant. Ça l'était quand on a commencé. Aujourd'hui, je ne suis pas sûr que ça le soit autant. Si on regarde même, enfin pas même, une boîte comme Apple par exemple, quand on regarde leur dernière WWDC, on voit à quel point en fait On est deux. Et à un moment donné, on est obligé de simplifier la vie au maximum.

**Léna** [56:41]: Oui, d'externaliser, bien sûr.

**Thomas Baignères** [56:44]: quelque part, malgré le côté géant, et je trouve qu'on les associe beaucoup trop à d'autres boîtes, alors qu'ils ont un business model qui est complètement différent, on voit à quel point ils font un effort pour justement permettre aux gens de déconnecter,

**Léna** [56:45]: La justification, en tout cas, elle fait sens. Et donc, 2017, entre-temps, l'écosystème européen s'est un peu développé en matière de cloud. Vous n'avez pas fait la migration petit à petit ?

**Thomas Baignères** [56:59]: de ne pas être forcés de retourner vers leurs produits en permanence, etc. Alors, il y a des gens qui nous ont rejoints en 2019. Et on le voit en tant que développeur, parce qu'ils nous mettent beaucoup de bâtons dans les roues, pour justement éviter de construire des apps qui permettent d'aller dans une direction qui soit vraiment au détriment de l'utilisateur final. Voilà, on a Cédric Sylvestre qui nous a rejoints et Jacques-André Bondy nous a rejoints aussi. En gros, on ne peut pas, à mon avis, faire une entreprise avec deux profils qui sont quand même très, très similaires. Ils ne sont pas encore arrivés au bout. Deux docteurs en crypto qui ne connaissent pas grand-chose au business development, encore que Mathieu a certainement encore des choses que j'ignore tellement il est fort. Mais je trouve qu'on doit leur reconnaître ces choses-là. Il y a des mastodontes qui font ces efforts-là. Mais bref, il y a les problèmes de marketing, les go-to-market, les business plans. Il y a des gens qui travaillent avec conviction aussi dans les grosses boîtes.

**Léna** [57:27]: Sans doute, c'est sûr.

**Thomas Baignères** [57:27]: Il y a énormément de choses qu'on peut évidemment apprendre à faire.

**Léna** [57:29]: Vos premiers clients, c'est des clients du public.

**Thomas Baignères** [57:30]: Mais il vaut beaucoup mieux s'entourer de gens dont c'est le métier, qui le font bien et qui évitent des écueils.

**Léna** [57:32]: Sur votre site, vous mentionnez le RAID. Ça, c'était le premier client qui vous a fait confiance et qui a dit...

**Thomas Baignères** [57:37]: Donc, on s'est entouré des meilleurs possibles. C'est peut-être pas le premier. Non, c'est pas les premiers. Et on était quatre en 2019. Ils l'ont fait très tôt dans notre vie et je leur serai toujours hyper reconnaissant.

**Léna** [57:42]: Et vous vous connaissiez d'avant ou vous avez fait un appel à...

**Thomas Baignères** [57:45]: Et puis, c'était une expérience incroyable de rencontrer des gens comme ça.

**Léna** [57:45]: Alors, on se connaissait.

**Thomas Baignères** [57:46]: On se connaissait d'avant. Je crois que ça, c'est indépendamment du domaine dans lequel vous lancez votre startup. C'est vraiment pas n'importe qui. C'était très intimidant.

**Léna** [57:54]: Il devait aussi être intimidé par un cryptologue.

**Thomas Baignères** [57:54]: S'associer avec des gens avec qui on peut travailler. Ça ne doit pas nécessairement être des amis au début, ça le deviendra forcément si on arrive à s'entendre.

**Léna** [57:56]: Non, dans le raid, il ne s'en pas intimidé.

**Thomas Baignères** [57:59]: Aujourd'hui, on est amis absolument.

**Léna** [58:01]: C'est ce que tu crois. Je ne sais pas.

**Thomas Baignères** [58:03]: Mais je pense que c'est très important de s'encadrer de gens qui sont plus forts que soi et en qui on a immensément confiance. Mais non, ils nous ont fait confiance tôt et on leur sera toujours reconnaissant. Pour ça et pour beaucoup d'autres choses d'ailleurs. Les deux sont fondamentaux parce que ce n'est pas facile, honnêtement, ce n'est pas simple. Mais ce n'était pas les premiers. Mais oui, on va dire le public en France a été à une époque de notre vie, clairement, ça devait faire 75% de notre chiffre à une époque. Il y a forcément des moments de stress. Que ce soit quand ça va mal et même quand ça va bien, parce qu'on n'a pas envie de rater le coche quand les choses vont bien. Alors, ce n'est plus le cas aujourd'hui parce que les grandes entreprises s'y sont mises aussi. Et ces moments de stress-là, si on n'est pas avec des gens qui sont, on va dire, câblés à la perfection, qui réussissent à rester calmes dans des moments compliqués, avec qui on a confiance, où on se dit, c'est des choses-là qui doivent être faites, je sais à quelle sera faite. Voilà, ils ont commencé à vendre aussi à l'étranger parce que quelque part, on arrive à faire valoir le fait que ce qu'on a créé, c'est de la technologie, de la science. Et que si la sécurité est garantie par de la science, en fait, cette sécurité n'a plus de frontières. Hyper bien. Mieux que si je le faisais moi-même. C'est hyper important.

**Léna** [58:37]: Oui, bien sûr.

**Thomas Baignères** [58:39]: Ce n'est pas qu'on est sûr parce qu'on est français.

**Léna** [58:39]: Et donc, globalement, Jacques-André, il est plutôt...

**Thomas Baignères** [58:40]: En fait, c'est pas ça le sujet.

**Léna** [58:43]: Est-ce qu'aujourd'hui, il a cette casquette marketing qui était son parcours de base ?

**Thomas Baignères** [58:43]: On est sûr parce que c'est des maths qui te garantissent que tes données ne vont pas partir dans tous les sens.

**Léna** [58:48]: Et pareil pour...

**Thomas Baignères** [58:49]: Et la science ne connaît pas de frontières. Donc c'est une garantie qui nous vaut de commencer à avoir une réputation aussi bien au-delà de la France.

**Léna** [58:51]: Cédric, qui est plutôt lui côté business. C'est toujours le cas aujourd'hui.

**Thomas Baignères** [58:54]: C'est toujours le cas aujourd'hui. Ça n'a pas bougé. Même s'il y a énormément de choses qui se décident à quatre, toutes les choses vraiment cruciales se font très, très souvent à quatre.

**Léna** [58:57]: Le use case pour une entreprise dans le privé, donc dans le public, évidemment, ils sont plus enclins naturellement à se tourner vers des solutions françaises et qui plus est sécurisées dans le sens de la sécurisation all vide.

**Thomas Baignères** [59:05]: Mais après, dans le run, day to day, chacun son...

**Léna** [59:09]: Oui, bien sûr. Et pourtant, c'est toi qui as la casquette de CEO aujourd'hui. Pour des entreprises privées, comment vous avez abordé le sujet ? Comment ça s'est fait ? Parce que c'est vrai que ce n'est pas... Vous êtes allé les voir en expliquant techniquement parlant vos différenciants. Comment, en tout cas, que ce soit les profils tech qui endossent la casquette de CEO ? Et le cas d'usage pour une entreprise privée, c'est quoi ? Parce qu'avec tout ce que ça représente aujourd'hui, donc des présences au salon, sur les médias et autres. C'est des comex qui l'utilisent pour discuter entre eux ?

**Thomas Baignères** [59:27]: C'est exactement ça. C'est ça. C'est exactement ce qu'on a fait. En fait, tout est passé et c'est peut-être une des raisons pour lesquelles on a mis... Alors, ça ne me déplaît pas. Je crois que ça commence par là. Il y a des fois où je me demande si c'était vraiment le bon choix. Autant de temps, on va dire, à se développer. Parce qu'on peut dire que quelques années pour une startup, c'est long. Parce que ça peut parfois être pesant et ça l'a parfois été. Mais on a mis du temps parce qu'il a fallu expliquer, il a fallu évangéliser, comme on dit dans le milieu. Donc, on pourra y revenir. Mais dans les moments, notamment, la directive de Madame Borne, où il y a eu... Ce qui nous allait très bien, en fait. Parce que c'est assez agréable de faire connaître des années de travail à des gens qui écoutent et qui sont capables de comprendre. Un enchaînement d'événements dans la presse où tout d'un coup, on passe d'un personnage complètement confidentiel à presque une personne publique. Donc, on a eu beaucoup d'interactions avec des RSSI, typiquement, mais aussi des DSI qui s'intéressent à la sécurité ou, de manière générale, à des gens techniques qui gravitent dans le monde des entreprises, de la cyber, etc.

**Léna** [59:58]: Vous êtes sous les...

**Thomas Baignères** [01:00:05]: Donc, on a pitché ça un nombre absolument incalculable de fois. On a répondu à beaucoup de questions techniques derrière, etc. Donc, faire connaître le produit, comment il fonctionne et les raisons pour lesquelles il fonctionne de cette façon-là, ça a pris du temps. Aujourd'hui, dans notre milieu, je pense que les gens commencent à vraiment comprendre comment ça marche et pourquoi est-ce que ça marche comme ça et les intérêts que ça peut avoir pour eux. Et pour répondre à ta question sur les cas d'usage dans les boîtes, Deux cas d'usage, au départ en tout cas essentiels, communication comex, il leur faut une application hyper simple à utiliser, juste envoyer un message, ça doit ressembler en gros aux usages qu'ils avaient avant quand ils utilisaient d'autres messageries beaucoup moins sécurisées. Donc il faut que ce soit simple d'utilisation, que ça puisse être déployable automatiquement avec des MDM. Et on a dans la solution entreprise le moyen de réintroduire la notion d'annuaire d'utilisateur. Ça fait une heure que je dis qu'il n'y a pas d'annuaire dans le vide. Dans la version entreprise, on peut réintroduire un annuaire. Avec les gens de l'entreprise. C'est celui de la boîte. Donc, tu te retrouves avec des utilisateurs de le vide dans la boîte qui peuvent rentrer en contact les uns avec les autres en un clic, de manière automatique, grâce à l'annuaire qui tourne dans la boîte. Donc, les intérêts de cet annuaire sont alignés avec l'entreprise, puisque c'est elle qui le maîtrise. Mais ils peuvent aussi sortir de leur entreprise, aller au FIC, venir ici et entrer en contact avec qui le souhaite, avec quelqu'un qui a téléchargé le vide. Qui utilisent de façon gratuite. Donc ça, c'est d'ailleurs un différenciant monumental, je pense, par rapport à beaucoup de solutions d'entreprise. On a fait une messagerie qui marche en entreprise, mais qui permet quand même de discuter avec d'autres gens, pas juste avec les gens de ta boîte.

**Léna** [01:01:41]: Ok. Et globalement, un de vos clients, c'est Matignon. Je ne sais pas du tout ce que ça représente. Alors l'Elysée. C'est l'Elysée.

**Thomas Baignères** [01:01:51]: Je me permets de le dire parce qu'Emmanuel Macron l'a fait savoir publiquement. Ce qui a un impact énorme pour nous. Évidemment, ça faisait un moment qu'on travaillait avec eux, on n'avait pas le droit de le dire, ou en tout cas, on ne s'autorisait pas. C'est secret. Dans ce milieu-là, ce qui n'est pas explicitement autorisé, on considère que c'est interdit. C'est aussi simple que ça. Et c'est une culture qui me va assez bien à un moment donné. Ce n'est pas la peine. On fait notre travail.

**Léna** [01:02:17]: Vous le faites dans l'ombre.

**Thomas Baignères** [01:02:18]: On le fait dans l'ombre et on le fait de manière... Puis surtout, on était tellement fiers quand on a commencé à travailler avec les... Ce n'est pas une question de politique. Il ne s'agit pas de savoir si on est proche d'un parti ou d'un autre, parce qu'évidemment... Il faut aller sur les réseaux. Je veux dire, on se fait... Ah, mais ils sont très copains avec En Marche, machin.

**Léna** [01:02:35]: Après, ça fait sens. Une entreprise qui a commencé à commercialiser en 2021, je veux dire, ça fait 10 ans qu'En Marche est au pouvoir. Donc, tu ne pouvais pas être proche d'un autre parti. Voilà.

**Thomas Baignères** [01:02:46]: Et je n'ai eu aucun pouvoir sur la décision qui a été faite. Quoi qu'il en soit, ou presque aucun. J'ai eu un vote. Bref, c'était un tel... C'est quand même, quand on part, on va dire, de rien, en fait. D'une idée où on se dit que ce serait incroyable de créer, en gros, la messagerie la plus sûre du monde, comme on s'amusait à l'appeler à une époque. Ce serait quand même incroyable qu'on arrive un jour à équiper un petit peu le président. On l'a fait. Ce jour-là, quand on rentre à la maison, il y a une petite larme à l'œil. Bien sûr, je m'étonne.

**Léna** [01:03:19]: Bravo. Et là, comment vous envisagez le changement de gouvernement ? Est-ce que tu penses qu'il y a des choix technologiques qui peuvent être remis en cause, puisque a priori, ça ne sera plus le même président ? On est tous sûrs de ça. Comment vous envisagez ?

**Thomas Baignères** [01:03:32]: Oui, je pense que ça pourrait arriver. Après, je pense qu'assez indépendamment du bord politique, les... Je pense que tous les politiques à peu près sont technologiquement éclairés ou ont des gens qui les éclaireront en leur disant, Il ne s'agit pas de mettre la French Tech en avant. On n'est pas dans le brouhaha qui est important aussi. On doit mettre les technologies françaises en avant. Mais là, il s'agit juste de dire qu'on a besoin d'un outil qui permette de sécuriser mieux que n'importe quel autre les communications de la France. C'est celui-là. Et coup de bol, en plus, il est français. Donc, il n'y a vraiment aucune bonne raison de s'en défaire. Donc, je suis peut-être complètement naïf. Peut-être qu'on se reverra dans un an et demi. Je te dirais, bon, ben voilà, ça s'est fait. Mais j'ai le sentiment qu'il n'y a strictement aucune raison et puis surtout on s'entend aussi très très bien avec des gens qui n'ont rien de politique qui sont toute la partie technique de ces institutions là, des lisés notamment des gens qui travaillent H24 qui sont brillants ici mais qui nous ont demandé on n'est pas arrivé là par hasard qui vous ont fait progresser aussi dans le développement ils nous ont fait énormément progresser et surtout ils nous ont challengé à mort parce qu'évidemment eux ils n'ont pas le droit à l'erreur vraiment pas donc ils nous ont bien bien challengé et c'était formidable de travailler avec eux et c'est des gens qui sont là aujourd'hui, qui seront là aussi demain voilà, cette entente là et cette confiance qu'on leur accorde et qu'ils nous accordent je pense que c'est là, j'espère inébranlable Oui bien sûr

**Léna** [01:04:58]: Élysée, ça ne comporte pas le Sénat, le Parlement ? Non, c'est juste l'Élysée. Ce serait aussi intéressant que ce genre de messagerie soit démocratisée.

**Thomas Baignères** [01:05:10]: On fait tout ce qu'on peut, mais c'est compliqué parce qu'il y a aussi une dimension politique, tout choix. Qui a été fait par l'un, est plus dur à faire par l'autre, ou plus facile à faire par l'autre, ça dépend. La France est un pays très politique. Quand on a commencé cette aventure, je me souviens d'avoir discuté avec quelqu'un qui se disait « moi je ne veux pas faire de politique ». Aujourd'hui, quelque part, malgré nous, on finit par en faire. Voilà, on va parler à des sénateurs, on va parler à des députés. On s'est exprimé à l'occasion des problématiques sur le chiffrement de bout en bout. On expliquait tout le mal qu'on pensait, en fait, des pseudo-solutions qui étaient apportées. Enfin bref, ça serait long de revenir là-dessus. Mais enfin voilà, on finit par le faire. Quelque part, malgré nous, on préférait très largement occuper 100% de notre temps, créer la plus belle solution qui soit. En fait, ce n'est pas possible.

**Léna** [01:05:58]: Vous avez un vrai rôle de devoir évangéliser, de devoir démocratiser ces sujets aussi aux grands ou en tout cas aux publics cibles qui sont l'écosystème technique qui gravite autour de ces institutions, autour des entreprises, évidemment. Et pour qui c'est... Ça va aussi à contre-courant de tout ce qu'on leur a appris sur les dernières dizaines d'années. C'est clair. Les chiffres publics que j'ai trouvés, ils datent de 2023. Comme tu disais, c'est un monde dans l'univers startup. Il y avait à peu près 100 000 utilisateurs déjà en 2023. Et en 2026, aujourd'hui, c'est...

**Thomas Baignères** [01:06:36]: On a fait x4. Je ne sais pas comment le prendre. Si on m'avait dit ça quand on a commencé, j'en ai signé les deux mains. C'est sûr que quand on regarde face à WhatsApp, ça doit faire 2000 heures de moins. Mais voilà, nous, on en est... 400 000 utilisateurs. Actifs, donc on ne parle pas d'installation. Donc, c'est vraiment des gens qui utilisent le vide. Voilà. Moi, j'en suis très fier, mais je peux comprendre que par rapport à des immenses solutions américaines, il reste un petit peu de travail.

**Léna** [01:07:06]: De toute façon, il reste du travail et l'ambition est grande, mais chaque jour et chaque année qui passe, vous arrivez à convaincre, en tout cas, de plus en plus d'utilisateurs. Et je pense que c'est ça, le vrai sujet. Ok. Globalement, si on se projette dans 12 à 24 mois, où est-ce que vous voulez emmener Olvid ?

**Thomas Baignères** [01:07:30]: 12 à 24 mois, je pense que la notion de souveraineté, le fameux multi-serveur, il est crucial dans le développement. Donc c'est vraiment quelque chose, on y travaille depuis un moment. Tout à l'heure, je ne crois pas l'avoir évoqué, mais par exemple, aujourd'hui, déjà les pièces jointes, toutes les photos, les vidéos, tout ce qu'on peut envoyer, avec son message, déjà tout ça, ça passe par une infrastructure de Clever Cloud. D'accord, ce n'était pas le cas avant. Ce n'était pas le cas avant, tout passait par AWS, alors presque tout. Il y a un certain nombre de choses qu'on avait mises en l'infra française, mais là on utilise du AWS à Paris, mais quand je dis de l'infra française, c'est des data centers franco-français. Mais voilà, donc cette idée de dire on va être capable d'aller vers... Un cloud vraiment souverain, ça va être un des gros axes de développement. Je pense probablement le plus important. Si on doit en garder un, c'est celui-là.

**Léna** [01:08:24]: C'est clair. Et si on parle, évidemment, on parle d'intelligence artificielle à peu près à toutes les sauces aujourd'hui en France et dans le monde, globalement, l'intelligence artificielle, ça fonctionne grâce à la quantité de données qu'elle ingère et qu'elle process. Vu que vous, vous ne processiez aucune donnée, aucune métadonnée également, comment t'intègres ? De l'intelligence artificielle dans le produit, est-ce que même c'est un souhait ?

**Thomas Baignères** [01:08:50]: Alors, on peut. Le faire à une échelle grand public, on ne sait pas faire. On réfléchit. En revanche, à l'échelle d'une entreprise, on sait déjà faire. Donc, dans la version entreprise de l'application, il est possible de déployer ce qu'on appelle des bots, pas le vide. Un bot, c'est un utilisateur de l'vide, mais qui n'est pas quelqu'un, mais qui est une machine. Typiquement, un serveur, un programme qui va tourner dans l'infra de l'entreprise qui a choisi cette option-là. Typiquement, un usage, on va voir Mistral, on les fait travailler, on fait travailler leur IA sur les données confidentielles de l'entreprise. On crée une IA, on héberge en interne. Comment est-ce qu'on donne accès aux utilisateurs de l'entreprise, aux employés de l'entreprise à cette IA ? On peut le faire via des bots. Typiquement, nous, on n'est pas des créateurs d'IA du tout. Je n'y connais pas grand-chose. Mais voilà, donc nous, on permet déjà d'utiliser des IA on-prem, comme on dit, via un canal de communication qui nous permet de savoir à quelle IA vous parlez. Votre question est chiffrée de bout en bout jusqu'à l'IA. Qui peut savoir, à un moment certain, qui pose la question, et donc peut déjà se demander est-ce que cette personne a le droit d'accéder à telle ou telle info. Si c'est le cas, elle fait son travail d'IA, elle calcule une réponse qui est envoyée directement dans la discussion. Donc en fait, on a un chat avec une IA qui est le chat le plus sûr du monde vers cette IA.

**Léna** [01:10:14]: Ok, donc oui, on premise, c'est dans les infrastructures des entreprises et non pas dans les infrastructures Clever ou AWS.

**Thomas Baignères** [01:10:23]: On pourrait éventuellement faire des choses comme ça, mais là, par exemple, tout d'un coup, il faut être très transparent sur le fait que la donnée va sortir du tuyau au vide pour pouvoir être processée par de l'IA. Et là, on va peut-être avoir besoin d'utiliser de l'infrastructure cloud, des choses comme ça. Mais là, on est dans le monde très professionnel de gens qui savent ce qu'ils font, qui savent ce qui est acceptable et ce qui n'est pas. Donc, ils font leur choix en fonction de ça. Et après, pour ce qui est du grand public, peut-être à terme, il faudra voir la direction que ça prend, mais de l'IA on device. Donc, on voit aujourd'hui les efforts, j'en ai toujours sur Apple, mais ils font ce travail-là. On considère toujours qu'ils sont un peu en retard par rapport à d'autres, je crois, sur ces sujets-là. Il n'en reste pas moins qu'eux. Vu le prix de leur téléphone, on peut comprendre, mais ils permettent de faire déjà un certain nombre de choses directement sur le téléphone. Donc là, s'il y a sur le téléphone des IA microscopiques qui font des tâches extrêmement précises, on n'est pas dans des gros LLM qui sont capables de faire le grand tout. Mais peut-être qu'il y a certaines fonctionnalités qui pourraient s'appuyer sur l'intelligence artificielle et qu'on pourrait s'autoriser à faire parce que ça reste fermé sur l'appareil de l'utilisateur.

**Léna** [01:11:37]: Mais par exemple, une fonctionnalité concrète pour un citoyen lambda, ce serait quoi ?

**Thomas Baignères** [01:11:41]: Du résumé, de la traduction. Typiquement, on arrive dans le vide, le groupe familial s'est emballé pendant le week-end, alors qu'on était dans un avion pendant 12 heures, on arrive, il y a 50 messages, ils nous font un résumé le plus rapidement possible. J'imagine que c'est le genre de choses qu'une IA locale serait capable de faire sur un bel iPhone.

**Léna** [01:12:00]: C'est vrai qu'on n'a pas envie de lire 50 messages qu'on a ratés. C'est vrai. Ok, et si on va un peu sur... Alors, des... Termes qui, pareil, aussi sont un peu à la mode, mais moi, j'aime bien comprendre concrètement comment ça se matérialise. Si on va sur du chiffrement post-quantique, qu'est-ce que c'est des sujets, vu que les messageries un peu connues, donc Telegram, WhatsApp, Signal aussi, ont commencé à migrer dessus. Vous, est-ce que c'est des... Chantier aussi sur lesquels vous allez ou vous êtes déjà peut-être ?

**Thomas Baignères** [01:12:38]: Alors on n'y est pas encore au sens où Olvid n'est pas au moment où on se parle post-quantique. Mathieu qui a plus d'une corde à son acte, je l'ai déjà dit, sa thèse de doctorat il l'a fait exactement sur ces sujets-là. Donc il s'y connaît 100 fois mieux que moi.

**Léna** [01:12:52]: Et c'était il y a 20 ans.

**Thomas Baignères** [01:12:53]: C'était il y a 20 ans mais en réalité à l'échelle de ce qui se fait, je ne dirais pas que les choses n'ont pas beaucoup bougé depuis parce qu'elles ont énormément bougé mais ce sont des problématiques qu'on a pris en compte dès la première. Ligne de conception de vie. Donc typiquement, quand on regarde l'architecture de la cryptographie au cœur de l'application, on voit que ce n'est pas si difficile que ça de faire cette transition. Parce qu'en fait, on sait depuis le début qu'un jour, on sera obligé de faire cette transition. Donc, je ne dis pas que la transition est facile à faire. Mais c'est juste qu'on le sait depuis le premier jour qu'on va la faire. Aujourd'hui, pour nous, ce n'est pas une priorité 1 au sens où on ne va pas la faire cette année. Par contre, on a fait « je pense l'année prochaine ». Donc, tout à l'heure, je dis, s'il n'y avait qu'une seule chose, ce serait la partie infra. Je pense que s'il y en a... Deux, il y a cette chose-là qui est fondamentale.

**Léna** [01:13:41]: Et si tu devais vulgariser, pour les auditeurs, globalement, ça veut dire quoi de passer sur du chiffrement...

**Thomas Baignères** [01:13:48]: Post-quantique ?

**Léna** [01:13:50]: Le chiffrement actuel à du chiffrement post-quantique.

**Thomas Baignères** [01:13:52]: Le chiffrement actuel, dans le vide, il y a plusieurs couches de chiffrement, si j'ose dire. La couche de chiffrement qui chiffre les messages, les piégeants de celle-là, elle est déjà post-quantique. Mais elle l'est sur à peu près... Enfin, chez tous ceux qui font du chiffrement de bout en bout proprement, un signal, WhatsApp, il n'y a pas de problème de ce point de vue-là. En fait, ce qui n'est pas post-quantique chez ces acteurs, là encore aujourd'hui, je crois, et en tout cas chez nous, c'est quand on entre en contact, là, on utilise de la cryptographie à clé publique. Qui, elles, utilisent des algorithmes qui sont faciles à casser par des ordinateurs quantiques. Ordinateurs quantiques qui, aujourd'hui, n'existent pas, qui existeront peut-être un jour. On a des startups fabuleuses en France, Alice et Bob, on a des boîtes de dingue. J'ai eu la chance d'en rencontrer, d'en connaître quelques gens qui travaillent là-bas. Ça a l'air assez fabuleux. Ceci étant dit, on est sur des temps extrêmement longs. Donc, je pense, de mon point de vue en tout cas, pas d'urgence absolue à le faire maintenant, là, en urgence. En revanche, à un moment donné, il faut quand même y aller. Et nous, on a en tête de le faire l'année prochaine.

**Léna** [01:14:54]: D'accord.

**Thomas Baignères** [01:14:54]: Voilà. Et pour la petite idée, il ne s'agit pas de remplacer. Il s'agit d'ajouter et de dire, voilà, à un moment donné, on ajoute, on ne rend pas ce chiffrement post-quantique obligatoire. Ne serait-ce que parce que les gens ne mettent pas à jour leur app en même temps. Donc il y a tout à fait quelqu'un qui met à jour son application en le vide. Il peut parler de post-quantique, mais à côté, l'autre ne met pas à jour. Et donc il faut bien qu'ils arrivent à continuer à se parler. Donc on ne peut pas rendre le truc obligatoire tout de suite. Et au bout de quelques mois, on dit « Ok, maintenant, tac, c'est obligatoire pour tout le monde. »

**Léna** [01:15:28]: Passionnant. Vraiment, ce sujet, c'est passionnant. On pourrait en parler encore pendant deux heures. Alors, on arrive au bout de l'échange. Globalement, si tu devais me recommander une personne qui serait assise à ta place et qui participerait à ce podcast, ça serait qui ?

**Thomas Baignères** [01:15:46]: Alors non, ça, c'est pas sympa. C'est pas sympa parce que je vais m'engueuler avec tellement de gens parce qu'on a croisé tellement de gens formidables sur la route qu'en choisir une, c'est l'enfer. C'est l'enfer. Je suis vraiment obligé, là ?

**Léna** [01:15:57]: Allez, deux, si tu veux. Mais globalement, il faut laisser aussi à d'autres invités citer d'autres personnes.

**Thomas Baignères** [01:16:05]: Erwann Kérodie, Cybele Angel. Oui. Une boîte... J'aime bien, j'aime beaucoup parce que moi déjà, ils ont formidablement réussi. Le mec est très sympa, je le connaissais d'avant. Donc Erwann, c'est un copain. Et j'aime bien parce que moi, j'ai eu la chance de les voir au moment où, en gros, ils ne sont pas beaucoup. Ça démarre. Et c'est une des seules boîtes que j'ai eu la chance de voir à tellement d'étapes. Et ils sont passés par tellement de choses. Ils sont aux Etats-Unis maintenant. Maintenant, ils sont aux US. Donc, c'est ceux que je connais le mieux, en fait. Donc, je vais me limiter à ça parce que je ne connais aucune autre boîte en cyber aussi bien que celle-là. Et qu'en plus, il sera formidable à s'appeler.

**Léna** [01:16:45]: Je serais ravie de le recevoir. Donc, Erwan, vraiment, vous êtes le bienvenu sur ce fauteuil parce que vraiment, c'est dans ma liste depuis quelques temps. Génial. Écoute, Thomas, vraiment, merci. Merci pour ta confiance et ta disponibilité. Donc, ce que je retiens un peu de notre échange globalement, c'est qu'il y a deux composantes qui font qu'une messagerie est réellement sécurisée, c'est le chiffrement et l'authentification. Voilà, donc ça, j'espère que le message est passé, que tous ceux qui nous écoutent repartiront avec cette conviction. Qu'aujourd'hui, c'est 400 000 utilisateurs au vide. Et je vous souhaite que ça soit exponentiel dans les années à venir avec des marchés dans le monde entier, notamment États-Unis, Russie et le contexte géopolitique devrait aller dans ce sens-là. Est-ce que tu souhaites conclure ou rajouter quelque chose ? Non, mais tu l'as magnifiquement fait. Je vais te laisser le mot de la fin. Ça marche. Eh bien, si tu nous écoutes et que tu veux comprendre comment se construit la cybersécurité en Europe, j'espère que cet épisode t'a donné un bout de la réponse. Le reste, on va continuer de le creuser un épisode à la fois. Merci beaucoup, à très bientôt. Voilà, c'est la fin de cet épisode. Merci d'avoir écouté jusqu'ici. Si cet échange vous a appris quelque chose, abonnez-vous sur toutes vos plateformes d'écoute. Et si un nom t'est venu en tête pendant l'écoute, quelqu'un qui bosse dans la sécurité, qui monte sa boîte ou qui veut comprendre comment ce marché se construit, partagez-lui l'épisode. C'est comme ça que ce podcast arrivera dans les bonnes oreilles. On se retrouve au prochain épisode. A très bientôt.
