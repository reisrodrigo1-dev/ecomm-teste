interface Cart {
    CustomerId?: number,
    CHILDREN: CartProduct[]
    increaseProduct: () => void
}