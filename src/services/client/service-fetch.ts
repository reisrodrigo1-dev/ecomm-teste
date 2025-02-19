import { useQuery } from "@tanstack/react-query";

const useFetch = <T>({
	key,
	fn,
}: {
	key: string;
	fn: () => Promise<T>;
}) =>
	useQuery<T>({
		queryKey: [key],
		queryFn: fn,
	});

export { useFetch };
