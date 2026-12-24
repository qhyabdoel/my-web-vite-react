import { profile } from "../data/content";

function Footer() {
	return (
		<footer className="site-footer">
			<div className="container footer-inner">
				<span>
					© {new Date().getFullYear()} {profile.fullName}
				</span>
				<span className="footer-note">
					Made with care on the web
				</span>
			</div>
		</footer>
	);
}

export default Footer;
