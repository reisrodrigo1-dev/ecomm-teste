import Link from "next/link";

interface InfoColumnProps {
	title: string;
	titleLink: string;
	infos: InfoChild[];
}

const InfoColumn = ({ infos, title, titleLink }: InfoColumnProps) => {
	return (
		<div className="col gap-3">
			<h3 className="font-semibold">
				{titleLink && <Link href={titleLink}>{title}</Link>}
				{!titleLink && title}
			</h3>
			<div>
				{infos.map((item) => (
					<h4
						key={item.infoTitle}
						className="flex gap-2 font-medium text-xs hover:brightness-75"
					>
						{item.infoLink && (
							<Link href={item.infoLink}>{item.infoTitle}</Link>
						)}
						{!item.infoLink && item.infoTitle}
					</h4>
				))}
			</div>
		</div>
	);
};

export { InfoColumn, type InfoColumnProps };
