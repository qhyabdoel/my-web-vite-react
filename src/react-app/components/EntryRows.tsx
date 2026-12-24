import type { Article, Project } from "../data/content";

function formatDate(iso: string): string {
	return new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${iso}T00:00:00Z`));
}

export function ArticleRow({ article }: { article: Article }) {
	return (
		<a className="entry-row" href={`#/articles/${article.slug}`}>
			<span className="entry-meta">{formatDate(article.date)}</span>
			<span className="entry-main">
				<span className="entry-title">{article.title}</span>
				<span className="entry-excerpt">{article.excerpt}</span>
			</span>
			<span className="entry-arrow" aria-hidden="true">
				↗
			</span>
		</a>
	);
}

export function ProjectRow({ project }: { project: Project }) {
	return (
		<div className="entry-row project-row">
			<span className="entry-meta">{project.year}</span>
			<div className="entry-main">
				<div className="project-heading">
					<h3 className="entry-title">{project.name}</h3>
					{project.href && (
						<a
							className="project-link"
							href={project.href}
							target="_blank"
							rel="noreferrer"
						>
							Visit ↗
						</a>
					)}
				</div>
				<p className="entry-excerpt">{project.description}</p>
				<ul className="tag-list" aria-label="Technologies">
					{project.tags.map((tag) => (
						<li key={tag}>{tag}</li>
					))}
				</ul>
			</div>
		</div>
	);
}
