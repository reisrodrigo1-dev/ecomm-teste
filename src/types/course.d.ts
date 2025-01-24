interface Course {
    id: number
    CryptId: string
    text: string
    active: boolean
    order: number
    parentCategoryId?: number
    UrlKey: string
    BannerFileUrl?: string
    CategoryProducts?: any
    children?: any
    MenuVisible: boolean
    URL: string

    // Feito para melhorar a experiencia

    ChildCategory: Course[]
}
