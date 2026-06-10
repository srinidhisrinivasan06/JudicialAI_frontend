FROM node:18-alpine

WORKDIR /app

# Copy package descriptors and lockfiles
COPY package.json .

# Install packages
RUN npm install

# Copy code modules
COPY . .

# Expose Vite dev server port
EXPOSE 5173

# Boot up the server
CMD ["npm", "run", "dev"]
