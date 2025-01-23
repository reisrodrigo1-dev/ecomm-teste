"use client";
// biome-ignore lint/suspicious/noShadowRestrictedNames: <explanation>
export default function Error({
	error,
}: { error: Error & { digest?: string } }) {
	return <div className="">Erro {error.message}</div>;
}
