import { socialLinks } from "@/constants/links";
import {
	FacebookLogoIcon,
	InstagramLogoIcon,
	TwitterLogoIcon,
	YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

type SocialNetwork = keyof typeof socialLinks;

interface SocialLinksProps {
	type: SocialNetwork;
}

const SocialLinks = ({ type }: SocialLinksProps) => {
	switch (type) {
		case "instagram":
			return (
				<Link
					target="_blank"
					href={socialLinks.instagram}
				>
					<InstagramLogoIcon
						size={24}
						className="hover:brightness-75"
					/>
				</Link>
			);
		case "facebook":
			return (
				<Link
					target="_blank"
					href={socialLinks.facebook}
				>
					<FacebookLogoIcon
						size={24}
						className="hover:brightness-75"
					/>
				</Link>
			);
		case "twitter":
			return (
				<Link
					target="_blank"
					href={socialLinks.twitter}
				>
					<TwitterLogoIcon
						size={24}
						className="hover:brightness-75"
					/>
				</Link>
			);
		case "youtube":
			return (
				<Link
					target="_blank"
					href={socialLinks.youtube}
				>
					<YoutubeLogoIcon
						size={24}
						className="hover:brightness-75"
					/>
				</Link>
			);
	}
};

export { SocialLinks, type SocialLinksProps };
