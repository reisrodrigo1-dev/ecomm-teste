const regions = {
    norte: 1,
    nordeste: 2,
    centro_oeste: 3,
    sudeste: 4,
    sul: 5,
    consultores: 6
}




const ambassorList: AmbassorList[] = [
    {
        regionId: regions.norte,
        regionName: "Norte",
        ambassors: [
            {
                ambassorId: 1,
                img: "/ambassors/Norte/1.webp",
                city: "PALMAS | TO",
                url: "https://instagram.com/emb.meucurso.palmas?utm_medium=copy_link",
                instagram: "emb.meucurso.palmas",
                phone: "63 98404-4020",
            }
        ],
    }, {
        regionId: regions.nordeste,
        regionName: "Nordeste",
        ambassors: [
            {
                ambassorId: 1,
                img: "/ambassors/Nordeste/2.webp",
                city: "FEIRA DE SANTANA | BA",
                url: "https://www.instagram.com/meucursofeiradesantana/?next=%2F",
                instagram: "meucursofeiradesantana",
                phone: "75 98237-8407",
            },
            {
                ambassorId: 2,
                img: "/ambassors/Nordeste/2.webp",
                city: "SALVADOR | BA",
                url: "https://www.instagram.com/meucursosalvador",
                instagram: "meucursosalvador",
                phone: "75 98237-8407",
            },
        ],
    },
    {
        regionId: regions.centro_oeste,
        regionName: "Centro-Oeste",
        ambassors: [{
            ambassorId: 1,
            img: "/ambassors/Centro-Oeste/1.webp",
            city: "GOIÂNIA | GO",
            url: "https://www.instagram.com/accounts/login/?next=/emb.meucurso.goiania/",
            instagram: "emb.meucurso.goiania",
            phone: "62 93945-1777",
        }],
    },
    {
        regionId: regions.sudeste,
        regionName: "Sudeste",
        ambassors: [
            {
                ambassorId: 1,
                img: "/ambassors/Sudeste/1.webp",
                city: "BAURU | SP",
                url: "https://www.instagram.com/emb.meucurso.bauru/?next=%2F",
                instagram: "emb.meucurso.bauru",
                phone: "14 99811-0403",
            },
            {
                ambassorId: 2,
                img: "/ambassors/Sudeste/2.webp",
                city: "JANDIRA | SP",
                url: "https://instagram.com/barbiedodireito?utm_medium=copy_link",
                instagram: "barbiedodireito",
                phone: "11 972595057",
            },

            {
                ambassorId: 3,
                img: "/ambassors/Sudeste/5.webp",
                city: "SÃO BERNARDO DO CAMPO | SP",
                url: "https://www.instagram.com/emb.meucurso.saobernardo/",
                instagram: "emb.meucurso.saobernardo",
                phone: "11 97699-0641",
            },
            {
                ambassorId: 4,
                img: "/ambassors/Sudeste/6.webp",
                city: "OSASCO | SP",
                url: "https://instagram.com/emb.meucurso.osasco?utm_medium=copy_link",
                instagram: "emb.meucurso.osasco",
                phone: "11 95411-8860",
            },
            {
                ambassorId: 5,
                img: "/ambassors/Sudeste/7.webp",
                city: "RIO DE JANEIRO | RJ",
                url: "https://www.instagram.com/meucursorj",
                instagram: "meucursorj",
                phone: "21 98068-3413",
            },
            {
                ambassorId: 6,
                img: "/ambassors/Sudeste/8.webp",
                city: "SANTOS | SP",
                url: "https://www.instagram.com/meucursobaixadasantista",
                instagram: "meucursobaixadasantista",
                phone: "13 99774-0609",
            },
            {
                ambassorId: 7,
                img: "/ambassors/Sudeste/9.webp",
                city: "VILA VELHA | ES",
                url: "https://www.instagram.com/emb.meucurso.cachoeiro/",
                instagram: "emb.meucurso.vilavelha",
                phone: "28 99298-0205",
            },
            {
                ambassorId: 8,
                img: "/ambassors/Sudeste/10.webp",
                city: "JUIZ DE FORA | MG",
                url: "https://www.instagram.com/emb.meucurso.jf/",
                instagram: "emb.meucurso.jf",
                phone: "32 98403-4797",
            },
            {
                ambassorId: 9,
                img: "/ambassors/Sudeste/12.webp",
                city: "CAMPINAS | SP ",
                url: "https://www.instagram.com/meucursocampinas/",
                instagram: "meucursocampinas",
                phone: "19 98961-9666",
            },
            {
                ambassorId: 10,
                img: "/ambassors/Sudeste/13.webp",
                city: "SÃO PAULO | SP",
                url: "https://www.instagram.com/_sobredireito/?next=%2F",
                instagram: "_sobredireito",
                phone: "11 94820-6006",
            },
            {
                ambassorId: 11,
                img: "/ambassors/Sudeste/14.webp",
                city: "SÃO PAULO | SP",
                url: "https://instagram.com/reginahinoue?utm_medium=copy_link",
                instagram: "reginahinoue",
                phone: "11 97687-3827",
            },
            {
                ambassorId: 12,
                img: "/ambassors/Sudeste/18.png",
                city: "FRANCA & RIBEIRÃO PRETO | SP",
                url: "https://www.instagram.com/meucurso.franca",
                instagram: "meucurso.franca",
                phone: "16 99224-8012",
            },
        ],
    },
    {
        regionId: regions.sul,
        regionName: "Sul",
        ambassors: [

            {
                ambassorId: 1,
                img: "/ambassors/Sul/1.webp",
                city: "PORTO ALEGRE | RS",
                url: "https://www.instagram.com/embaixadormeucurso.poa/",
                instagram: "embaixadormeucurso.poa",
                phone: "51 99909-577",
            },
            {
                ambassorId: 2,
                img: "/ambassors/Sul/3.webp",
                city: "MARINGÁ / PR",
                url: "https://instagram.com/emb.meucurso.maringa?utm_medium=copy_link",
                instagram: "emb.meucurso.maringa",
                phone: "44 99802-5837",
            },
        ],
    }, {
        regionId: regions.consultores,
        regionName: "Consultores",
        ambassors: [
            {
                ambassorId: 1,
                img: "/ambassors/Consultores/3.webp",
                city: "SÃO PAULO - SP",
                url: "",
                instagram: "Izabele Manzieri",
                phone: "11 91460-3336",
            },
            {
                ambassorId: 2,
                img: "/ambassors/Consultores/6.png",
                city: "GUARUJÁ - SP",
                url: "",
                instagram: "Ana Paula Ribas",
                phone: "13 99663-6110",
            },
        ]
    }
]

export { ambassorList, regions }
