FROM node:24-alpine
WORKDIR /app
ENV HOST=0.0.0.0 PORT=8080 CLIFFE_DB=/app/data/cliffe.sqlite
COPY --chown=node:node server.mjs ./
COPY --chown=node:node public/ ./public/
RUN mkdir -p /app/data && chown node:node /app/data && chmod 700 /app/data
USER node
EXPOSE 8080
VOLUME ["/app/data"]
CMD ["node", "server.mjs"]
