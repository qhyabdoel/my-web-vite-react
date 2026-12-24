import { useEffect, useState } from "react";

function getPath(): string {
	const hash = window.location.hash.replace(/^#/, "");
	if (!hash || hash === "/") return "/";
	return hash.startsWith("/") ? hash : `/${hash}`;
}

export function useHashRoute(): string {
	const [path, setPath] = useState(getPath);

	useEffect(() => {
		const onHashChange = () => {
			setPath(getPath());
			window.scrollTo(0, 0);
		};
		window.addEventListener("hashchange", onHashChange);
		return () => window.removeEventListener("hashchange", onHashChange);
	}, []);

	return path;
}
