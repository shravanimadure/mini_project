# Use Node.js official image
FROM node:18-alpine

# set working directory
WORKDIR /MINI_PROJECT

# copy package.json and install dependencies
COPY package.json package-lock.json* ./
RUN npm install --production

# copy rest of the app
COPY . .

# expose port
EXPOSE 3000

# start server
CMD ["npm", "start"]
