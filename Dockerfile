# ----------------
# Builder Stage
# ----------------
FROM node:18-slim

# Set the working directory inside the container
WORKDIR /vue-ui

# Copy the package.json and install dependencies
COPY ./package*.json ./
RUN npm install --legacy-peer-deps

# Copy the rest of the application files
COPY . .

COPY ./entrypoint.sh ./

RUN chmod +x entrypoint.sh

# Build the project for production
#RUN npm run build
ENTRYPOINT ["bash", "/vue-ui/entrypoint.sh"]
