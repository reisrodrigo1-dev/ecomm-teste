import { InstagramLogo, Phone } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

interface AmbassorCardProps {
    infos: Pick<Ambassor, 'city' | 'img' | 'instagram' | 'phone' | 'url'>,
    size?: { width: number, height: number },
}

const AmbassorCard = ({ infos, size = { height: 150, width: 150 } }: AmbassorCardProps) => {
    const { height, width } = size
    return (
        <div className={"col aspect-square size-[300px] w-max items-center justify-center gap-2 overflow-hidden rounded-lg border border-accent-primary bg-white p-15 shadow-lg transition-all duration-300 dark:border-2 dark:border-neutral-600/20"}>
            <h2 className="text-center font-bold text-accent-primary text-lg">
                {infos.city}
            </h2>
            <Image alt={`embaixador - ${infos.city}`} src={infos.img} width={height} height={width} className="" />
            <h3 className="col items-center gap-2 font-light text-red-900 text-sm *:hover:text-red-700" >
                {
                    !infos.url && <span className="font-bold text-lg no-underline">
                        {infos.instagram}
                    </span>
                }
                {infos.url &&
                    <Link target="_blank" className="flex items-end gap-2 underline " href={infos.url}>
                        <InstagramLogo size={20} color="url(#instagram)"  >
                            <linearGradient id='instagram' x1="0%" y1="50%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#FCB045" />
                                <stop offset="40%" stopColor="#FD1D1D" />
                                <stop offset="100%" stopColor="#833AB4" />
                            </linearGradient>
                        </InstagramLogo> {infos.instagram}
                    </Link>
                }
                <Link target="_blank" className="flex items-end gap-2 underline" href={`tel:+55 ${infos.phone}`}>
                    <Phone size={20} /> {infos.phone}
                </Link>
            </h3>
        </div>
    );
};

export { AmbassorCard, type AmbassorCardProps };