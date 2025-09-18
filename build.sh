#!/usr/bin/bash

docker build -t ecomm \
  --build-arg API_ECOMM_PREFIX=https://apiecommerce.meucurso.com.br \
  --build-arg NEXT_PUBLIC_NEXTAUTH_URL=localhost:3000 \
  --build-arg NEXT_PUBLIC_CAPTCHA_KEY=6Lc9G2cUAAAAAI9u_EXznu2LxoylszgWqFdf6fZc \
  --build-arg PORT=3001 \
  --build-arg DATABASE_URL=file:./prisma/db/prisma.db .
