import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="col m-auto items-center text-muted-foreground gap-20">
            <div>
                <h1 className="flex items-center gap-20 font-black text-8xl">
                    <Image alt='bipe triste' width={100} height={100} src={'/bipe/sad_bipe.png'} />
                    404
                </h1>
                <h2>Ops... o que você procura não foi encontrado :/</h2>
            </div>

            <Button variant={'mc'}>

                <Link href="/">Voltar para Home!</Link>
            </Button>
        </div>
    )
}