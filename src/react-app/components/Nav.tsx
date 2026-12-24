import { useEffect, useState } from "react";
import { profile } from "../data/content";

type Theme = "light" | "dark";

const navItems = [
	{ label: "Articles", href: "#/articles", prefix: "/articles" },
	{ label: "Projects", href: "#/projects", prefix: "/projects" },
	{ label: "About", href: "#/about", prefix: "/about" },
];

function getStoredTheme(): Theme | null {
	const stored = localStorage.getItem("theme");
	return stored === "light" || stored === "dark" ? stored : null;
}

function Nav({ path }: { path: string }) {
	const [storedTheme, setStoredTheme] = useState<Theme | null>(getStoredTheme);
	const [systemDark, setSystemDark] = useState(() =>
		window.matchMedia("(prefers-color-scheme: dark)").matches,
	);

	const isDark = storedTheme ? storedTheme === "dark" : systemDark;

	useEffect(() => {
		if (storedTheme) {
			document.documentElement.dataset.theme = storedTheme;
		} else {
			delete document.documentElement.dataset.theme;
		}
	}, [storedTheme]);

	useEffect(() => {
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, []);

	const toggleTheme = () => {
		const next: Theme = isDark ? "light" : "dark";
		setStoredTheme(next);
	};

	return (
		<header className="site-header">
			<div className="container header-inner">
				<a className="wordmark" href="#/" aria-label={`${profile.name} — home`}>
					{profile.name}
					<span className="wordmark-dot">.</span>
				</a>

				<nav className="site-nav" aria-label="Main navigation">
					{navItems.map((item) => {
						const active = path.startsWith(item.prefix);
						return (
							<a
								key={item.href}
								href={item.href}
								className="nav-link"
								aria-current={active ? "page" : undefined}
							>
								{item.label}
							</a>
						);
					})}
					<button
						type="button"
						className="theme-toggle"
						onClick={toggleTheme}
						aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
						title={`Switch to ${isDark ? "light" : "dark"} theme`}
					>
						{isDark ? (
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<circle cx="12" cy="12" r="4" />
								<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
							</svg>
						) : (
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
							</svg>
						)}
					</button>
				</nav>
			</div>
		</header>
	);
}

export default Nav;
