import type { ReactNode } from "react";

export default function SearchLayout({ children }: { children: ReactNode }) {
	return <div className="wrapper my-10 flex justify-center">{children}</div>;
}
