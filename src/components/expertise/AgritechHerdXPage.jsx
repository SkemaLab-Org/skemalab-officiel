"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, BrainCircuit, Database, GitBranch, Layers3, Smartphone, UsersRound, WifiOff, Clock3, HeartPulse, ChartNoAxesCombined, ArrowRight, Plus } from "lucide-react";

const erpPillars = [
	{ icon: Layers3, title: "Gérer toute l’activité au même endroit", body: "Des animaux et de leur santé à l’alimentation, la reproduction et la production, HerdX couvre les grands cycles de l’élevage. Stocks, achats, ventes, finances, équipes, équipements et traçabilité s’inscrivent dans le même pilotage." },
	{ icon: UsersRound, title: "Relier les personnes qui font vivre l’élevage", body: "Éleveurs, équipes, vétérinaires et coopératives peuvent travailler à partir d’informations partagées, avec des accès adaptés à leurs rôles. Les observations et les interventions ne restent plus isolées dans des carnets ou des échanges séparés." },
	{ icon: GitBranch, title: "S’adapter à chaque exploitation", body: "Un socle commun couvre les besoins transversaux, puis des parcours dédiés tiennent compte des espèces élevées et de leurs cycles. La structure active les volets utiles à son activité et peut faire évoluer son organisation." },
];

const intelligenceLayers = [
	{ icon: Database, title: "Le contexte de l’exploitation", body: "Les observations du quotidien prennent leur sens lorsqu’elles sont reliées à l’historique, aux animaux ou aux lots, à l’alimentation et aux événements déjà enregistrés." },
	{ icon: BrainCircuit, title: "Une lecture assistée par l’IA", body: "HerdX ambitionne de rapprocher ces informations, de faire ressortir des signaux à examiner et de formuler des recommandations adaptées au contexte, avec les éléments qui les motivent." },
	{ icon: GitBranch, title: "Des actions qui restent maîtrisées", body: "À partir d’une recommandation, la plateforme peut préparer une tâche, un rappel ou une étape de suivi. L’éleveur garde la main pour vérifier et valider les actions importantes." },
];

const speciesPacks = [
	["Bovins · lait et viande", "Suivi des troupeaux laitiers et allaitants, de la santé à la production."],
	["Ovins", "Gestion des troupeaux, des cycles d’élevage et des périodes clés de commercialisation."],
	["Poulets de chair et volailles de chair", "Suivi des bandes, de leur croissance, de leur alimentation et des résultats d’élevage."],
	["Pondeuses", "Suivi des bandes, de la ponte, de la qualité des œufs et de la production."],
	["Caprins", "Gestion des troupeaux caprins et suivi de leurs cycles et performances."],
	["Camélins", "Un parcours adapté aux élevages de dromadaires et à leurs besoins spécifiques."],
	["Lapins", "Suivi des élevages cunicoles, de la reproduction à la production."],
	["Apiculture", "Gestion des ruches, des colonies et des récoltes au fil des saisons."],
	["Aquaculture", "Suivi des bassins, des lots et des cycles de production aquacole."],
];

const principles = [
	["Pensé pour l’élevage marocain", "Une plateforme imaginée pour des réalités de terrain, des filières variées et des usages mobiles, avec des langues et des niveaux de familiarité numérique différents."],
	["Multi-espèces, avec du contexte", "Une base commune pour les exploitations, tandis que les cycles et les repères propres à chaque espèce sont pris en compte dans l’analyse."],
	["Utile même quand le réseau manque", "La conception vise à faciliter la saisie mobile et la continuité des opérations essentielles lorsque la connexion est limitée."],
];

function Heading( { eyebrow, title, children } ) {
	return <div className="max-w-3xl"><p className="label-mono text-accent">{ eyebrow }</p><h2 className="section-title mt-4 text-fg">{ title }</h2>{ children && <p className="mt-5 text-lg leading-relaxed text-muted">{ children }</p> }</div>;
}

export default function AgritechHerdXPage() {
	return <>
		<section className="relative overflow-hidden bg-[#07110e] pb-20 pt-32 text-cream sm:pb-28 sm:pt-40">
			<div className="pointer-events-none absolute -end-24 top-24 h-72 w-72 rounded-full border border-accent-bright/15 sm:h-96 sm:w-96" />
			<div className="shell relative"><p className="label-mono text-accent-bright">AgriTech · HerdX par SkemaLab</p>
				<div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-16">
					<div className="max-w-4xl"><h1 className="font-display text-5xl leading-[0.98] tracking-tight sm:text-7xl">HerdX : l’ERP d’élevage qui transforme les données en décisions.</h1><p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/70 sm:text-xl">Une plateforme pour piloter l’activité d’élevage, relier les personnes qui la font vivre et utiliser l’intelligence artificielle afin de mieux comprendre le terrain et décider de la suite.</p>
						<div className="mt-8 flex flex-wrap gap-3"><Link href="#erp" className="inline-flex min-h-12 items-center gap-2 bg-accent-bright px-5 text-sm font-semibold text-[#07110e]">Découvrir HerdX <ArrowDown size={ 16 } /></Link><Link href="/#contact" className="inline-flex min-h-12 items-center border border-cream/25 px-5 text-sm font-semibold text-cream hover:border-accent-bright">Parler du projet <ArrowUpRight size={ 16 } /></Link></div>
					</div>
					<div className="relative isolate overflow-hidden border border-cream/10 bg-cream/[0.03] p-6 sm:p-7"><div className="pointer-events-none absolute -end-10 -top-14 -z-10 h-48 w-48 rounded-full border border-accent-bright/20" /><div className="pointer-events-none absolute -end-3 -top-7 -z-10 h-32 w-32 rounded-full border border-accent-bright/15" /><BrainCircuit className="mb-6 text-accent-bright/80" size={ 32 } strokeWidth={ 1.2 } aria-hidden="true" /><p className="label-mono text-accent-bright">Intelligence opérationnelle pour l’élevage</p><p className="mt-3 text-sm leading-relaxed text-cream/65">Des données de terrain aux décisions mieux éclairées — avec l’humain aux commandes.</p><div className="mt-6 h-px w-16 bg-accent-bright/60" /></div>
				</div>
			</div>
		</section>

		<section className="section-y bg-surface"><div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"><Heading eyebrow="Le point de départ" title="Un élevage se joue dans les liens entre les événements." /><div className="space-y-5 text-base leading-relaxed text-muted"><p>Une baisse de consommation, une observation inhabituelle, un traitement récent ou un changement dans un lot peuvent chacun sembler isolés. Leur intérêt apparaît quand ils sont compris ensemble et replacés dans l’histoire de l’exploitation.</p><p>Or les informations restent souvent dispersées entre carnets, fichiers, messages et mémoire des équipes. Le défi n’est donc pas seulement de numériser la gestion : c’est de transformer ce qui est observé en compréhension utile, au bon moment.</p><p>HerdX est conçu pour faire ce lien, en réunissant le suivi de l’élevage et une couche d’intelligence contextualisée.</p></div></div></section>

		<section id="erp" className="section-y bg-page"><div className="shell"><Heading eyebrow="Le socle HerdX" title="Un ERP pour piloter toute l’exploitation d’élevage.">HerdX réunit dans une même plateforme les services dont les éleveurs et leurs partenaires ont besoin pour gérer l’activité, suivre les opérations et garder une vision claire de l’exploitation.</Heading><div className="mt-10 grid grid-cols-3 border-y border-line py-5 text-center"><div><strong className="block font-display text-3xl text-accent">23</strong><span className="mt-1 block text-xs text-muted sm:text-sm">modules métier</span></div><div className="border-s border-line"><strong className="block font-display text-3xl text-accent">9</strong><span className="mt-1 block text-xs text-muted sm:text-sm">packs espèce</span></div><div className="border-s border-line"><strong className="block font-display text-xl text-accent sm:text-3xl">Web + mobile</strong><span className="mt-1 block text-xs text-muted sm:text-sm">pour le bureau et le terrain</span></div></div><div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">{erpPillars.map(({ icon: Icon, title, body }, i) => <article key={title} className="bg-page p-7 sm:p-8"><span className="label-mono text-accent">0{i + 1} / ERP</span><Icon className="mt-7 text-accent" size={ 28 } aria-hidden="true" /><h3 className="mt-5 font-display text-xl leading-snug text-fg">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{body}</p></article>)}</div></div></section>

		<section className="section-y bg-surface"><div className="shell"><Heading eyebrow="Packs par espèce" title="Un HerdX adapté aux réalités de chaque élevage.">Le socle ERP s’ajuste aux espèces et aux cycles de production. Chaque pack apporte les repères métier utiles à la filière, tout en gardant une vision unifiée de l’exploitation.</Heading><div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">{speciesPacks.map(([title, body], i) => <article key={title} className="bg-surface p-6 sm:p-7"><span className="label-mono text-accent">0{i + 1} / Pack espèce</span><h3 className="mt-5 font-display text-lg leading-snug text-fg">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{body}</p></article>)}</div></div></section>

		<section id="intelligence" className="section-y bg-page"><div className="shell"><Heading eyebrow="L’idée HerdX" title="Un ERP d’élevage qui ne se contente pas d’enregistrer">Le socle organise les informations de l’exploitation. L’IA les met en relation pour aider les équipes à passer du constat à une action réfléchie.</Heading><div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">{intelligenceLayers.map(({ icon: Icon, title, body }, i) => <article key={title} className="bg-page p-7 sm:p-8"><span className="label-mono text-accent">0{i + 1} / Intelligence</span><Icon className="mt-7 text-accent" size={ 28 } aria-hidden="true" /><h3 className="mt-5 font-display text-xl leading-snug text-fg">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{body}</p></article>)}</div></div></section>

		<section className="section-y bg-page"><div className="shell"><Heading eyebrow="Une innovation ancrée dans le terrain" title="L’intelligence doit s’adapter à l’élevage, pas l’inverse." /><div className="mt-10 grid gap-5 md:grid-cols-3">{principles.map(([title, body], i) => <article key={title} className="border-t-2 border-accent p-6"><span className="label-mono text-accent">0{i + 1}</span><h3 className="mt-5 font-display text-xl text-fg">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{body}</p></article>)}</div></div></section>

		<section className="overflow-hidden bg-[#07110e] py-16 text-cream sm:py-24">
			<div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
				<div className="max-w-xl">
					<p className="label-mono text-accent-bright">L’application HerdX</p>
					<h2 className="mt-5 font-display text-4xl leading-[1.04] tracking-tight sm:text-6xl">Auprès de chaque animal.<br /><span className="text-accent-bright">Sur le terrain comme au bureau.</span></h2>
					<p className="mt-6 text-lg leading-relaxed text-cream/70">L’ERP accompagne les éleveurs, les équipes de terrain, les vétérinaires et les coopératives sur Android et iOS, avec une version web installable sur ordinateur et tablette.</p>
					<div className="mt-8 space-y-5">
						<div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-cream/15 bg-cream/[0.04] text-accent-bright"><Smartphone size={ 19 } /></span><div><h3 className="font-semibold">Une application pour vos équipes</h3><p className="mt-1 text-sm leading-relaxed text-cream/65">Une expérience cohérente entre le mobile, le web et les outils déjà utilisés à l’exploitation.</p></div></div>
						<div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-cream/15 bg-cream/[0.04] text-accent-bright"><Clock3 size={ 19 } /></span><div><h3 className="font-semibold">Les gestes du quotidien, rapidement</h3><p className="mt-1 text-sm leading-relaxed text-cream/65">Enregistrer une naissance, un traitement, une pesée, une vente ou une mortalité en quelques étapes.</p></div></div>
						<div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-cream/15 bg-cream/[0.04] text-accent-bright"><WifiOff size={ 19 } /></span><div><h3 className="font-semibold">Continuez même sans connexion</h3><p className="mt-1 text-sm leading-relaxed text-cream/65">Consulter et saisir les informations utiles hors ligne, puis synchroniser les données au retour du réseau.</p></div></div>
					</div>
				</div>
				<div className="relative flex min-h-[34rem] items-center justify-center">
					<div className="absolute h-[22rem] w-[22rem] rounded-full border border-accent-bright/20 sm:h-[28rem] sm:w-[28rem]" />
					<div className="absolute h-[17rem] w-[17rem] rounded-full border border-accent-bright/10 sm:h-[22rem] sm:w-[22rem]" />
					<div className="relative z-10 w-[18rem] rotate-[2deg] rounded-[2.7rem] border-[7px] border-[#f2ede2] bg-[#f2ede2] p-1.5 shadow-[0_24px_55px_rgba(0,0,0,0.4)] sm:w-[19rem]">
						<div className="absolute left-1/2 top-1 z-20 h-5 w-20 -translate-x-1/2 rounded-b-xl bg-[#f2ede2]" />
						<div className="overflow-hidden rounded-[2rem] bg-[#fbfaf7] px-3 pb-3 pt-5 text-[#292d2b]">
							<div className="flex items-center justify-between border-b border-[#d9d6ce] pb-3 text-xs"><span className="font-bold">HerdX</span><span className="uppercase tracking-[0.18em] text-[#167e70]">Élevage</span></div>
							<p className="mt-4 text-sm font-semibold">Bonjour 👋</p><p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#656c68]">Votre exploitation</p>
							<div className="mt-3 rounded-md border border-[#b5d5ce] bg-[#e8f3ef] p-2.5"><div className="flex items-center gap-2 text-[11px] font-semibold"><WifiOff size={ 14 } className="text-[#167e70]" /> Mode hors ligne prêt</div><p className="mt-1 text-[10px] leading-relaxed text-[#4f5e59]">Les opérations essentielles restent accessibles.</p></div>
							<div className="mt-4 flex items-center justify-between text-[11px] font-semibold"><span>Accès rapides</span><span className="text-[#167e70]">Tout voir</span></div>
							<div className="mt-2 divide-y divide-[#d9d6ce]">{[["Fiches animales", "Consulter le cheptel", Smartphone], ["Suivi sanitaire", "Traitements et rappels", HeartPulse], ["Activités récentes", "Pesées · naissances · ventes", ChartNoAxesCombined]].map(([title, text, Icon]) => <div key={title} className="flex items-center gap-2 py-2.5"><span className="flex h-8 w-8 items-center justify-center rounded bg-[#e8f3ef] text-[#167e70]"><Icon size={ 15 } /></span><span className="min-w-0 flex-1"><span className="block text-[10px] font-semibold">{title}</span><span className="mt-0.5 block text-[9px] text-[#656c68]">{text}</span></span><ArrowRight size={ 13 } className="text-[#167e70]" /></div>)}</div>
							<div className="mt-2 flex items-center justify-center gap-2 border border-dashed border-[#78b8aa] bg-[#edf6f2] py-3 text-[11px] font-medium"><Plus size={ 14 } className="text-[#167e70]" /> Enregistrer une activité</div>
							<div className="mt-3 flex justify-around border-t border-[#d9d6ce] pt-2 text-[#167e70]"><Smartphone size={ 14 } /><HeartPulse size={ 14 } /><ChartNoAxesCombined size={ 14 } /><UsersRound size={ 14 } /></div>
						</div>
					</div>
					<div className="absolute right-0 top-[18%] z-20 border border-cream/15 bg-[#10221d] px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-accent-bright shadow-sm">Android &amp; iOS</div>
					<div className="absolute bottom-[14%] left-0 z-20 max-w-48 border border-[#c4e4dc] bg-[#f2ede2] p-3 text-[10px] leading-relaxed text-[#34413c] shadow-sm"><span className="font-semibold text-[#167e70]">Hors ligne, sans interruption</span><br />Synchronisation au retour du réseau, avec gestion visible des conflits de saisie.</div>
				</div>
			</div>
		</section>

		<section className="section-y bg-surface"><div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"><Heading eyebrow="Une IA responsable" title="L’IA éclaire la décision. Le professionnel la garde." /><div className="space-y-5 text-base leading-relaxed text-muted"><p>Dans HerdX, l’intelligence artificielle est pensée comme une aide contextualisée : elle peut mettre en évidence des évolutions, préparer des tâches et expliquer les éléments qui soutiennent une recommandation.</p><p>Les faits enregistrés, les estimations et les propositions doivent rester distinguables. Les décisions importantes nécessitent une validation humaine ; l’IA n’a pas vocation à remplacer le jugement de l’éleveur ni l’expertise vétérinaire.</p><p>Cette approche permet de faire évoluer la plateforme progressivement, en évaluant l’utilité et la fiabilité des fonctions sur le terrain.</p></div></div></section>

		<section className="section-y bg-page"><div className="shell"><Heading eyebrow="La vision" title="Faire émerger une intelligence utile à chaque exploitation.">HerdX ambitionne de devenir une plateforme AgriTech multi-espèces qui aide les éleveurs, les vétérinaires et les coopératives à mieux comprendre leurs opérations et à agir avec une information plus cohérente.</Heading><div className="mt-10 grid gap-5 md:grid-cols-2"><article className="border border-line p-7"><h3 className="font-display text-xl text-fg">Une mémoire opérationnelle partagée</h3><p className="mt-3 text-sm leading-relaxed text-muted">Les événements et observations forment un historique lisible qui peut aider les personnes autorisées à travailler à partir d’un même contexte.</p></article><article className="border border-line p-7"><h3 className="font-display text-xl text-fg">Une intelligence qui progresse avec les usages</h3><p className="mt-3 text-sm leading-relaxed text-muted">À mesure que des données fiables et contextualisées sont réunies, HerdX pourra évaluer de nouvelles aides à la décision adaptées aux réalités de l’élevage marocain.</p></article></div></div></section>

		<section className="bg-[#07110e] py-16 text-cream sm:py-20"><div className="shell flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center"><div><p className="label-mono text-accent-bright">AgriTech · HerdX</p><h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight sm:text-4xl">Et si les données de l’élevage aidaient enfin à voir venir ?</h2><p className="mt-4 max-w-2xl leading-relaxed text-cream/65">Échangeons autour de HerdX et de la façon dont l’IA peut soutenir des décisions plus éclairées sur le terrain.</p></div><Link href="/#contact" className="inline-flex min-h-12 items-center gap-3 bg-accent-bright px-5 text-sm font-semibold text-[#07110e]">Parler du projet <ArrowUpRight size={ 16 } /></Link></div></section>
	</>;
}
