"use client";

import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

export default function Studio() {
	const { t } = useI18n();
	const intro = t.aboutIntro;
	const home = t.aboutHome;
	const page = t.aboutPage;

	return (
		<section id="agence" className="section-y bg-page zellige-spot zellige-spot--mid-end zellige-spot--large">
			<span id="skemalab" aria-hidden="true" className="block h-0" />

			<div className="shell">
				<Reveal>
					<div className="label-mono flex items-center gap-3 text-accent">
						<span className="section-index" aria-hidden="true">05</span>
						<span className="h-4 w-px bg-accent/50" aria-hidden="true" />
						<span className="text-fg/75">{ home.sectionLabel }</span>
					</div>
				</Reveal>

				<div className="mt-9 grid items-start gap-10 sm:mt-12 min-[900px]:grid-cols-[1fr_0.9fr] min-[900px]:gap-16">
					<div className="min-w-0">
						<Reveal>
							<h2 className="section-title max-w-[22ch] font-semibold text-fg">{ home.title }</h2>
							<p className="mt-5 max-w-[52ch] text-[15px] leading-[1.7] text-muted">{ home.p1 }</p>
						</Reveal>
					</div>
					<div className="min-w-0">
						<Reveal delay={ 0.12 }>
							<div className="border-s-2 border-accent/70 py-1 ps-5">
								<p className="label-mono text-accent">{ home.promiseEyebrow }</p>
								<blockquote className="mt-3 max-w-[34ch] font-display text-[clamp(1.25rem,2vw,1.6rem)] font-light leading-[1.3] tracking-[-0.02em] text-fg">
									« { home.promiseText } »
								</blockquote>
							</div>
							<div className="mt-8 flex flex-wrap items-center gap-3">
								<Button href="#contact">
									{ home.cta }
									<ArrowUpRight size={ 16 } className="rtl-flip" />
								</Button>
								<Button href="/our-story" variant="outline">
									{ page.heroCta1 }
								</Button>
							</div>
						</Reveal>
					</div>
				</div>

				<div className="mt-10 grid gap-5 border-t border-line pt-6 text-[15px] leading-[1.7] text-muted min-[900px]:grid-cols-[1fr_0.9fr] min-[900px]:gap-16">
					<p>{ home.p2 }</p>
					<p>{ intro.secondary }</p>
				</div>
			</div>
		</section>
	);
}
