FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
# install all deps (including dev) to be able to build TypeScript
RUN npm install --legacy-peer-deps --silent
COPY . .
RUN npm run build
# remove devDependencies to keep image smaller
RUN npm prune --production
EXPOSE 3000
CMD ["node", "dist/main"]
