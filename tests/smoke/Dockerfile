FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY vitest.config.integration.ts ./
COPY tests/integration ./tests/integration

CMD ["npm", "run", "integration"]