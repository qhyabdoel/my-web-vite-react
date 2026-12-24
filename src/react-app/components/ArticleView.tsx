import { articles } from "../data/content";

function formatDate(iso: string): string {
	return new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${iso}T00:00:00Z`));
}

function ArticleView({ slug }: { slug: string }) {
	const index = articles.findIndex((article) => article.slug === slug);
	const article = articles[index];

	if (!article) {
		return (
			<section className="page">
				<header className="page-header">
					<p className="eyebrow">404</p>
					<h1 className="page-title">Article not found</h1>
					<p className="page-intro">
						That piece doesn&apos;t exist — it may have moved or never been written.
					</p>
					<a className="text-link" href="#/articles">
						← Back to articles
					</a>
				</header>
			</section>
		);
	}

	const next = articles[index + 1];

	return (
		<article className="article" aria-labelledby="article-title">
			<a className="back-link" href="#/articles">
				← All articles
			</a>
			<header className="article-header">
				<p className="article-meta">
					<time dateTime={article.date}>{formatDate(article.date)}</time>
					<span aria-hidden="true">·</span>
					<span>{article.readingTime}</span>
				</p>
				<h1 id="article-title" className="article-title">
					{article.title}
				</h1>
				<p className="article-excerpt">{article.excerpt}</p>
				<ul className="tag-list" aria-label="Topics">
					{article.tags.map((tag) => (
						<li key={tag}>{tag}</li>
					))}
				</ul>
			</header>

			<div className="article-body">
				{article.body.map((block, blockIndex) => {
					switch (block.type) {
						case "heading":
							return <h2 key={blockIndex}>{block.text}</h2>;
						case "quote":
							return <blockquote key={blockIndex}>{block.text}</blockquote>;
						case "list":
							return (
								<ul key={blockIndex}>
									{block.items.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							);
						case "paragraph":
							return <p key={blockIndex}>{block.text}</p>;
					}
				})}
			</div>

			<footer className="article-footer">
				<a className="back-link" href="#/articles">
					← All articles
				</a>
				{next && (
					<a className="next-link" href={`#/articles/${next.slug}`}>
						<span className="next-label">Next article</span>
						<span className="next-title">{next.title} →</span>
					</a>
				)}
			</footer>
		</article>
	);
}

export default ArticleView;
