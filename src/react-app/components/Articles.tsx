import { articles } from "../data/content";
import { ArticleRow } from "./EntryRows";

function Articles() {
	return (
		<section className="page" aria-labelledby="articles-title">
			<header className="page-header">
				<p className="eyebrow">Writing</p>
				<h1 id="articles-title" className="page-title">
					Articles
				</h1>
				<p className="page-intro">
					Short notes on design, code, and making things for the web.
				</p>
			</header>
			<div className="entry-list">
				{articles.map((article) => (
					<ArticleRow key={article.slug} article={article} />
				))}
			</div>
		</section>
	);
}

export default Articles;
