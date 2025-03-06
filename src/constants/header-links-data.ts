interface HeaderLink {
    id: number
    link: string
    text: string
    bold: boolean
}

const headerLinks: HeaderLink[] = [
    {
        id: 1, link: '', text: 'Advocacia do Futuro',
        bold: true
    },
    {
        id: 2, link: '', text: 'Embaixadores',
        bold: false
    },
    {
        id: 3, link: '', text: 'Eventos Gratuitos',
        bold: false
    },
    {
        id: 4, link: '', text: 'Blog',
        bold: false
    },
]

export { headerLinks }