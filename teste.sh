docker run -d \
  --name ecommerce-container \
  -p 3001:3001 \
  -e API_ECOMM_PREFIX="https://apiecommerce.meucurso.com.br" \
  -e AUTH_SECRET="DHVBkOJ4oyyZUh7uAyhjOCi9BDGDvxn3iTb0xYBqCg8" \
  -e NEXT_PUBLIC_NEXTAUTH_URL="https://lojameucurso.com.br" \
  -e NEXT_PUBLIC_CAPTCHA_KEY="6Lc9G2cUAAAAAI9u_EXznu2LxoylszgWqFdf6fZc" \
  --restart unless-stopped \
  oyeramc/ecommerce:latest