import { projects } from "../data/content";
import { ProjectRow } from "./EntryRows";

function Projects() {
	return (
		<section className="page" aria-labelledby="projects-title">
			<header className="page-header">
				<p className="eyebrow">Work</p>
				<h1 id="projects-title" className="page-title">
					Projects
				</h1>
				<p className="page-intro">
					Small tools, experiments, and things built to be used.
				</p>
			</header>
			<div className="entry-list">
				{projects.map((project) => (
					<ProjectRow key={project.name} project={project} />
				))}
			</div>
		</section>
	);
}

export default Projects;
