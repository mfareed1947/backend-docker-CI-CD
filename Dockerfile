
# 1. Select the Node.js base image
FROM node:24-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy package files into the container
COPY package*.json ./

# 4. Install production dependencies
RUN npm ci --omit=dev

# 5. Copy application source code
COPY server.js .

# 6. Document the port used by the application
EXPOSE 3000

# 7. Start the Node.js application
CMD ["node", "server.js"]