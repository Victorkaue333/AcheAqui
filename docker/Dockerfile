FROM node:22-alpine AS base
# Prisma engines need OpenSSL on Alpine
RUN apk add --no-cache openssl
WORKDIR /app
COPY package*.json ./
COPY frontend/package.json frontend/package.json
COPY backend/package.json backend/package.json
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run db:generate
RUN npm run build

FROM node:22-alpine
RUN apk add --no-cache openssl
WORKDIR /app
COPY --from=base /app /app
ENV NODE_ENV=production
CMD ["npm","run","start","-w","frontend"]
