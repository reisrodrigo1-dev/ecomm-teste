interface Course {
    id: number
    CryptId: string
    text: string
    active: boolean
    order: number
    parentCategoryId?: any
    UrlKey: string
    BannerFileUrl?: any
    CategoryProducts?: any
    children?: any
    MenuVisible: boolean
    URL: string

    // Feito para melhorar a experiencia

    ChildCategory: Course[]
}
