"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { contactInfo } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/motion/Reveal";

export default function Identity() {
	const { t } = useI18n();
	const copy = t.aboutPage;

	return (
		<section id="skemalab" className="section-y relative overflow-hidden bg-page zellige-spot zellige-spot--top-end">
			<div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-brand/8 blur-[150px]" />

			<div className="shell relative">
				<Reveal>
					<SectionHeader label={ copy.identityEyebrow } title={ copy.identityTitle } />
				</Reveal>

				<div className="mt-12 grid items-start gap-10 sm:mt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
					<div className="min-w-0">
						<Reveal delay={ 0.06 }>
							<p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{ copy.identityBody[ 0 ] }</p>
							<p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{ copy.identityBody[ 1 ] }</p>

							<dl className="mt-8">
								<div className="grid gap-1 border-t border-line px-2 py-4 sm:grid-cols-[0.4fr_1fr] sm:items-baseline sm:gap-6">
									<dt className="label-mono text-muted">{ copy.hqLabel }</dt>
									<dd className="text-sm leading-relaxed text-fg/85">{ contactInfo.locations.join( " · " ) }</dd>
								</div>
								<div className="grid gap-1 border-t border-line px-2 py-4 sm:grid-cols-[0.4fr_1fr] sm:items-baseline sm:gap-6">
									<dt className="label-mono text-muted">{ copy.scopeLabel }</dt>
									<dd className="text-sm leading-relaxed text-fg/85">{ copy.scopeValue }</dd>
								</div>
							</dl>

							<Link href="/#contact" className="link-underline mt-5 inline-flex items-center gap-2 text-sm font-medium text-fg hover:text-accent">
								{ t.ctaBanner.ctaPrimary }
								<ArrowUpRight size={ 15 } className="rtl-flip" aria-hidden="true" />
							</Link>
						</Reveal>
					</div>

					<Reveal delay={ 0.1 } className="relative min-w-0 overflow-hidden border border-line bg-surface p-7 sm:p-9 lg:p-10">
						<div aria-hidden="true" className="pointer-events-none absolute -end-12 -top-12 h-48 w-48 rounded-full border border-accent/15" />
						<div className="relative border-s-2 border-accent/70 ps-5 sm:ps-6">
							<p className="label-mono text-accent">{ copy.standardBadge }</p>
							<h3 className="mt-4 max-w-md font-display text-2xl leading-tight text-fg sm:text-3xl">{ copy.standardTitle }</h3>
							<p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{ copy.standardText }</p>
						</div>
						<div aria-hidden="true" className="relative mt-8 h-px w-full bg-line">
							<span className="absolute start-0 top-0 h-px w-16 bg-accent" />
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
