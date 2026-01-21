FROM node:16-alpine

# Set working directory
WORKDIR /app

# Add node_modules/.bin to PATH
ENV PATH /app/node_modules/.bin:$PATH

# Install dependencies
COPY package.json ./
RUN npm install

# Copy source code
COPY . ./

# Expose port 3000
EXPOSE 3000

# Start development server
CMD ["npm", "start"]
