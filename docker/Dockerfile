FROM node:24-bookworm-slim AS build

ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

RUN npm install --global pnpm@12.3.4
COPY package.json ./
# TODO(14/ATV-002): replace with frozen install when pnpm-lock.yaml is generated.
RUN pnpm install --no-frozen-lockfile

COPY . .
RUN pnpm build

FROM node:24-bookworm-slim AS runtime

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

WORKDIR /app
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public

USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "const http=require('http'); const host=process.env.PUBLIC_BASE_DOMAIN||'meusistemaonline.app.br'; const req=http.get({hostname:'127.0.0.1',port:3000,path:'/',headers:{host}},res=>process.exit(res.statusCode>=200&&res.statusCode<400?0:1)); req.on('error',()=>process.exit(1))"

CMD ["node", "server.js"]
