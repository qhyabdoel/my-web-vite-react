import { profile } from "../data/content";

function About() {
	return (
		<section className="page about" aria-labelledby="about-title">
			<header className="page-header">
				<p className="eyebrow">About</p>
				<h1 id="about-title" className="page-title">
					{profile.fullName}
				</h1>
				<p className="page-intro">{profile.role}</p>
			</header>

			<div className="about-body">
				{profile.about.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</div>

			<div className="about-columns">
				<div>
					<h2 className="mini-title">Elsewhere</h2>
					<ul className="plain-list">
						{profile.links.map((link) => (
							<li key={link.label}>
								<a
									href={link.href}
									target={link.href.startsWith("mailto:") ? undefined : "_blank"}
									rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
								>
									{link.label} ↗
								</a>
							</li>
						))}
					</ul>
				</div>
				<div>
					<h2 className="mini-title">Get in touch</h2>
					<p className="about-note">{profile.availability}</p>
					<a className="text-link" href={`mailto:${profile.email}`}>
						{profile.email} <span aria-hidden="true">→</span>
					</a>
				</div>
			</div>
		</section>
	);
}

export default About;
