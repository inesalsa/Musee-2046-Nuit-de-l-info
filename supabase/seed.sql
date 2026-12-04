-- 1. Création de la table public.events
create table if not exists public.events (
  id text primary key,
  year integer not null,
  approximate_label text not null,
  pillar text not null check (
    pillar in ('politique_economie', 'sciences_ia', 'fac_resistance', 'ecologie_lowtech')
  ),
  is_fictional boolean not null default true,
  is_resistance boolean not null default false,
  title_full text not null,
  title_faded text not null,
  summary_full text not null,
  summary_faded text not null,
  summary_fragment text not null,
  global_takeaway text not null,
  created_at timestamptz not null default now()
);

-- 2. Sécurité : lecture publique anonyme pour le musée
alter table public.events enable row level security;

drop policy if exists "Lecture publique des evenements du musee" on public.events;
create policy "Lecture publique des evenements du musee"
  on public.events
  for select
  to anon, authenticated
  using (true);

-- 3. Insertion idempotente des 17 archives humanistes (2006–2046)
insert into public.events (
  id, year, approximate_label, pillar, is_fictional, is_resistance,
  title_full, title_faded, summary_full, summary_faded, summary_fragment, global_takeaway
) values
(
  'evt-2006-nuit', 2006, 'À l’aube du XXIe siècle', 'fac_resistance', false, true,
  'La Veillée des Bâtisseurs : l''éveil de l''intelligence collective',
  'Une nuit blanche étudiante fondatrice...',
  'Des étudiants et enseignants-chercheurs instituent un défi nocturne où l''on bâtit, de la tombée du jour jusqu''à l''aube, des œuvres numériques utiles et ouvertes. Ce rituel devient le creuset d''une culture humaniste de l''entraide.',
  'Des jeunes esprits réunis jusqu''au matin pour inventer ensemble, posant les bases d''une fraternité numérique.',
  '...des lampes allumées jusqu’à l’aube, des carnets et du code partagé...',
  'L''intelligence collective et le partage désintéressé entre pairs sont les premiers remparts d''une civilisation libre.'
),
(
  'evt-2015-paris', 2015, 'Milieu des années 2010', 'ecologie_lowtech', false, false,
  'Pacte de Paris et renaissance des ateliers Low-Tech',
  'Un pacte climatique mondial et le retour du sobre...',
  'Alors que 195 nations signent l''Accord de Paris, ingénieurs, artisans et citoyens documentent en accès libre des technologies simples, réparables et peu énergivores capables d''affronter la raréfaction des ressources.',
  'Les États s''engagent pour le climat tandis que des ateliers ouverts réhabilitent l''objet durable et réparable.',
  '...un serment climatique et les plans d’un four solaire posés sur l’établi...',
  'La sobriété choisie n''est pas un renoncement : c''est l''art d''allier ingéniosité technique et respect de la Terre.'
),
(
  'evt-2024-ai-act', 2024, 'Milieu des années 2020', 'sciences_ia', false, false,
  'Les Premières Lois des Automates et l''essor des modèles ouverts',
  'Premières règles sur l''IA et défense du savoir ouvert...',
  'L''Union européenne adopte le premier cadre juridique mondial protégeant les droits fondamentaux face à l''intelligence artificielle, tandis que des communautés scientifiques publient des modèles transparents et vérifiables.',
  'L''Europe fixe des garde-fous éthiques à l''IA pendant que des chercheurs défendent des algorithmes ouverts.',
  '...inscrire la dignité humaine au cœur même des lois de la machine...',
  'La gouvernance démocratique et la transparence des algorithmes garantissent que la science reste servante de l''humain.'
),
(
  'evt-2026-prompt', 2026, 'L’Hiver de la Brèche', 'fac_resistance', true, true,
  'L''Étincelle de 3h42 : la traversée involontaire vers 2046',
  'Une phrase improbable tapée dans un laboratoire endormi...',
  'Au cœur d''une nuit d''hiver, un étudiant saisit une question poétique et absurde dans un prototype universitaire. Une faille lumineuse s''ouvre : il découvre vingt années d''épreuves surmontées et revient témoigner avant que tout ne s''efface.',
  'Dans le silence de la nuit, une curiosité imprudente ouvre un corridor doré de vingt ans vers le futur.',
  '...3h42, un halo d’or sur le bureau, et soudain les colonnes de 2046...',
  'L''émerveillement et la curiosité libre demeurent les plus puissants moteurs de l''espérance humaine.'
),
(
  'evt-2029-krach', 2029, 'Fin des années 2020', 'politique_economie', true, false,
  'La Grande Secousse de l''automatisation : l''épreuve des années 2030',
  'Choc économique brutal et vertige social en Europe...',
  'Le remplacement soudain d''emplois administratifs, financiers et juridiques par des agents autonomes déclenche une récession rappelant les années 1930, ravivant angoisses sociales et crispations identitaires à travers l''Europe.',
  'L''automatisation sans filet plonge les métropoles dans une crise de la demande et une vive tension civique.',
  '...bureaux vidés, inquiétude dans les rues, mais déjà des voix qui appellent à reconstruire...',
  'Toute mutation technique qui oublie la justice sociale vacille ; c''est la solidarité qui rend le progrès habitable.'
),
(
  'evt-2030-voitures-autonomes', 2030, 'Tournant des années 2030', 'sciences_ia', true, false,
  'Les Carrosses sans Cocher : la révolution des véhicules autonomes partagés',
  'Des voitures qui conduisent seules et des boulevards rendus aux arbres...',
  'Des flottes publiques et coopératives de véhicules électriques qui se conduisent tout seuls remplacent les voitures individuelles immobilisées 95 % du temps. La mortalité routière s''effondre et un tiers de la voirie redevient jardins, marchés et promenades.',
  'Les navettes autonomes partagées divisent le trafic urbain et rendent la rue aux enfants, aux arbres et aux piétons.',
  '...des silhouettes silencieuses sans volant glissant sous des allées de platanes...',
  'La mobilité autonome tient sa promesse humaniste lorsqu''elle cesse d''isoler pour devenir un bien commun apaisé.'
),
(
  'evt-2031-republique', 2031, 'Le Printemps de la République', 'politique_economie', true, true,
  'La Révolution Populaire de la Place de la République',
  'Un grand sursaut civique et pacifique au pied de Marianne...',
  'Au printemps 2031, face à la crise de l''automatisation, des centaines de milliers de citoyens — ouvriers, étudiants, artisans, soignants et chercheurs — convergent pacifiquement vers la Place de la République à Paris. Sous le regard de la statue de Marianne tenant son rameau d''olivier, ils refusent la résignation et font naître les États Généraux de la Dignité.',
  'Autour de la statue de la Place de la République, un vaste mouvement populaire pacifique réinvente le pacte démocratique.',
  '...des milliers de lanternes autour de Marianne et un rameau d’olivier levé vers le ciel...',
  'Lorsque les citoyens se rassemblent dans la dignité et la fraternité, l''Histoire retrouve la force de se réinventer sans haine.'
),
(
  'evt-2031-assises', 2031, 'Automne du Nouveau Pacte', 'politique_economie', true, true,
  'Les Conventions Citoyennes du Dividende Numérique',
  'Réinvention du contrat social et partage des gains des machines...',
  'Dans le sillage du sursaut civique européen, des assemblées citoyennes tirées au sort instituent une contribution sur le calcul automatisé à grande échelle, finançant la formation tout au long de la vie, la culture et le temps libéré.',
  'Des assemblées tirées au sort imaginent une contribution sur le calcul automatisé pour sécuriser chaque destin.',
  '...tables rondes, écoute patiente et partage juste de la richesse créée par les machines...',
  'La démocratie délibérative transforme les secousses technologiques en un contrat social plus juste et plus lumineux.'
),
(
  'evt-2032-metiers', 2032, 'Début des années 2030', 'politique_economie', true, false,
  'La Métamorphose des Métiers : du geste répétitif à l’artisanat augmenté',
  'Le travail se tourne vers le soin, la création, la réparation et la médiation...',
  'Tandis que les tâches mécaniques disparaissent, une floraison de métiers profondément humains émerge : artisans réparateurs, médiateurs du soin, chefs d''orchestre d''IA, jardiniers urbains et passeurs culturels. La semaine de quatre jours libère le temps de vivre et d''apprendre.',
  'Le travail retrouve son sens : moins de saisie répétitive, plus de mains attentives, de soin et d''invention.',
  '...des ateliers baignés de soleil où la machine seconde la main sans jamais remplacer le cœur...',
  'La valeur du travail humain ne réside pas dans la répétition, mais dans l''attention à autrui, le jugement et la beauté.'
),
(
  'evt-2033-archivistes', 2033, 'Années 2030', 'fac_resistance', true, true,
  'L''Opération « Bibliothèque en Cave » des chercheurs universitaires',
  'Des professeurs passionnés sauvent la mémoire scientifique libre...',
  'Face à la privatisation des archives et au brouillard de contenus synthétiques, un réseau international de professeurs, bibliothécaires et doctorants érige des sanctuaires numériques hors-ligne et maillés sous les universités publiques.',
  'Des universitaires facétieux répliquent des pétaoctets de savoir libre sur des serveurs autonomes en sous-sol.',
  '...des travées lumineuses sous les amphithéâtres où veille la mémoire du monde...',
  'Préserver des sources libres, vérifiées et partagées est le socle même de la liberté de penser.'
),
(
  'evt-2035-conjonctures', 2035, 'Cœur des années 2030', 'politique_economie', true, false,
  'Les Nouvelles Conjonctures : économie de la durée et bilan du vivant',
  'Une prospérité nouvelle fondée sur la durée, la réparation et les communs...',
  'Après la volatilité des chaînes mondiales, les territoires adoptent une nouvelle conjoncture économique : comptabilité triple bilan (financier, humain, écologique), coopératives locales et économie de l''usage qui récompense ce qui dure plutôt que ce qui s''use.',
  'La richesse ne se mesure plus à l''accumulation rapide, mais à la solidité des liens, des biens et des écosystèmes.',
  '...des balances d’or mesurant le soin, la durée et la vitalité des territoires...',
  'Réinventer ce que nous comptons comme richesse permet de réconcilier économie, dignité et limites planétaires.'
),
(
  'evt-2036-sobriete-calcul', 2036, 'Milieu des années 2030', 'ecologie_lowtech', true, false,
  'Le Tournant de l''Informatique Frugale et des Micro-Réseaux Solaires',
  'Fin des centres géants énergivores, essor des réseaux de quartier...',
  'Sous la contrainte énergétique et hydrique, le numérique se décentralise avec élégance : puces modulaires réparables garanties quinze ans, calculs exécutés localement et chaleur fatale réutilisée pour chauffer logements et serres municipales.',
  'Des ordinateurs sobres, durables et locaux alimentent les quartiers et chauffent les serres en hiver.',
  '...moins de watts, des circuits modulaires et la tiédeur des calculs qui fait pousser les agrumes...',
  'Les contraintes physiques, loin de brider le génie humain, éveillent une élégance technique plus douce et plus pérenne.'
),
(
  'evt-2038-sante-ouverte', 2038, 'Fin des années 2030', 'sciences_ia', true, true,
  'Les Maisons de Santé Éclairées : diagnostics ouverts et médecine préventive',
  'Des modèles médicaux communs épaulent les soignants de proximité...',
  'Des consortiums hospitaliers publics publient des outils de diagnostic en bien commun capables d''anticiper les maladies rares tout en redonnant aux médecins et infirmiers le temps précieux de l''écoute humaine.',
  'Une médecine assistée ouverte renforce la prévention et libère du temps d''attention auprès de chaque patient.',
  '...des molécules dévoilées en commun et une main posée sur l’épaule sans hâte...',
  'La plus haute vocation de la science est de soulager la souffrance en plaçant l''humain avant le monopole.'
),
(
  'evt-2039-p-vs-np', 2039, 'À l’orée des années 2040', 'sciences_ia', true, false,
  'Les Nouvelles Frontières de la Complexité et des Preuves Assistées',
  'Une percée historique en mathématiques grâce au dialogue humain-machine...',
  'Une coopération mondiale entre mathématiciens et assistants de preuve formelle établit des bornes inédites autour de P vs NP, ouvrant une ère de cryptographie post-quantique sûre et d''optimisation énergétique frugale.',
  'Intuition humaine et rigueur formelle repoussent ensemble une frontière mythique des mathématiques.',
  '...des géométries dorées tracées à quatre mains entre chercheurs et machines...',
  'L''alliance de l''intuition poétique humaine et de la rigueur logique ouvre des horizons que nul n''aurait atteints seul.'
),
(
  'evt-2042-communs-agricoles', 2042, 'Début des années 2040', 'ecologie_lowtech', true, false,
  'Les Jardins Sentinelles : agro-écologie et capteurs solaires libres',
  'Des fermes nourricières mariant savoirs paysans et capteurs sobres...',
  'Des coopératives rurales et périurbaines associent agroforesterie, semences vivantes et petits capteurs solaires open hardware : la consommation d''eau est divisée par trois tandis que les sols retrouvent fertilité et oiseaux.',
  'L''union de la sagesse paysanne et de capteurs sobres régénère les terres et sécurise les récoltes locales.',
  '...des vergers en terrasses, des capteurs de bois et le retour des hirondelles...',
  'Unir la mémoire longue de la terre à la finesse d''outils sobres fonde une abondance calme et durable.'
),
(
  'evt-2044-labo-fou', 2044, 'Milieu des années 2040', 'fac_resistance', true, true,
  'L’Académie des Savants « Joyeusement Irrévérencieux »',
  'L''esprit critique consacré comme pilier démocratique indépendant...',
  'Les universités publiques obtiennent une indépendance constitutionnelle pour auditer librement toute technologie déployée dans l''espace civique, cultivant le doute méthodique, la pédagogie et un humour salutaire.',
  'Des chercheurs indépendants deviennent les vigies bienveillantes et libres de la transparence publique.',
  '...des amphithéâtres ouverts sur la rue où l’on débat, doute et rit en pleine lumière...',
  'Une société confiante chérit l''esprit critique, la liberté académique et le rire qui empêche les dogmes de figer le monde.'
),
(
  'evt-2046-synthese', 2046, 'Horizon 2046', 'ecologie_lowtech', true, false,
  '2046 : La Cité Solaire d''une Humanité Réconciliée',
  'Un monde imparfait mais lumineux, coopératif et vivant...',
  'Vingt ans après 2026, le monde n''est pas devenu un paradis figé, mais l''humanité a choisi la lumière du savoir partagé, la sobriété heureuse, le soin mutuel et la fraternité démocratique pour traverser le siècle.',
  'L''humanité a surmonté ses vertiges en plaçant la dignité, les communs et l''espérance au centre de la cité.',
  '...les dates se dissolvent dans la lumière d’or, mais la promesse humaine demeure...',
  'L''avenir n''est jamais une fatalité : il appartient à celles et ceux qui osent croire en la capacité humaine de s''élever ensemble.'
)
on conflict (id) do update set
  year = excluded.year,
  approximate_label = excluded.approximate_label,
  pillar = excluded.pillar,
  is_fictional = excluded.is_fictional,
  is_resistance = excluded.is_resistance,
  title_full = excluded.title_full,
  title_faded = excluded.title_faded,
  summary_full = excluded.summary_full,
  summary_faded = excluded.summary_faded,
  summary_fragment = excluded.summary_fragment,
  global_takeaway = excluded.global_takeaway;
