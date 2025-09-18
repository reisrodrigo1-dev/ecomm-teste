#!/usr/bin/bash

docker build -t ecomm \
  --build-arg API_ECOMM_PREFIX=https://apiecommerce.meucurso.com.br \
  --build-arg NEXT_PUBLIC_NEXTAUTH_URL=localhost:3000 \
  --build-arg NEXT_PUBLIC_CAPTCHA_KEY=6Lc9G2cUAAAAAI9u_EXznu2LxoylszgWqFdf6fZc \
  --build-arg PORT=3001 \
  --build-arg DATABASE_URL='postgresql://neondb_owner:npg_dH7IDsw6BSjm@ep-lingering-rice-ac23n6vs-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require' .
