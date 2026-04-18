FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# copy packagefiles first before source code, re run anytime the package changes
COPY package*.json ./

# install production dependecies only
RUN npm install --omit=dev

# Copy the rest of the source code
COPY  . .

# port that the app listens on
EXPOSE 3000

# Run as a non-root user
USER node
# Start Command(CMD)
CMD [ "node", "server.js" ]