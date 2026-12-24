import { articles, profile, projects } from "../data/content";
import { ArticleRow, ProjectRow } from "./EntryRows";

function Home() {
	return (
		<>
			<section className="hero" aria-labelledby="hero-title">
				<p className="eyebrow">
					<span className="status-dot" aria-hidden="true" />
					{profile.role}
				</p>
				<h1 id="hero-title" className="hero-title">
					{profile.headline}
				</h1>
				<p className="hero-intro">{profile.intro}</p>
				<div className="hero-actions">
					<a className="text-link" href="#/articles">
						Read the articles <span aria-hidden="true">→</span>
					</a>
					<a className="text-link" href="#/projects">
						Explore projects <span aria-hidden="true">→</span>
					</a>
				</div>
			</section>

			<section className="section" aria-labelledby="latest-writing">
				<div className="section-head">
					<h2 id="latest-writing" className="section-title">
						Writing
					</h2>
					<a className="section-more" href="#/articles">
						All articles <span aria-hidden="true">→</span>
					</a>
				</div>
				<div className="entry-list">
					{articles.slice(0, 3).map((article) => (
						<ArticleRow key={article.slug} article={article} />
					))}
				</div>
			</section>

			<section className="section" aria-labelledby="selected-work">
				<div className="section-head">
					<h2 id="selected-work" className="section-title">
						Selected projects
					</h2>
					<a className="section-more" href="#/projects">
						All projects <span aria-hidden="true">→</span>
					</a>
				</div>
				<div className="entry-list">
					{projects.slice(0, 2).map((project) => (
						<ProjectRow key={project.name} project={project} />
					))}
				</div>
			</section>

			<section className="contact-strip" aria-label="Contact">
				<p className="contact-label">Say hello</p>
				<a className="contact-email" href={`mailto:${profile.email}`}>
					{profile.email}
				</a>
				<p className="contact-note">{profile.availability}</p>
			</section>
		</>
	);
}

export default Home;
