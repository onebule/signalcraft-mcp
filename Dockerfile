FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
RUN chmod +x ./bin/signalcraft-mcp.mjs
ENV SIGNALCRAFT_MCP_URL=https://niqivo.top/api/mcp
ENTRYPOINT ["node", "/app/bin/signalcraft-mcp.mjs"]
