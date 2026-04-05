# ----------------
# Builder Stage
# ----------------
FROM node:22-slim

# Set the working directory inside the container
WORKDIR /vue-ui


# Copy the rest of the application files
COPY . .

# Install the dependencies
RUN npm install

# Copy the entrypoint script to build the project in the volume
#COPY ./entrypoint.sh ./

#RUN chmod +x entrypoint.sh

# Build the project for production
#RUN npm run build
#ENTRYPOINT ["bash", "/vue-ui/entrypoint.sh"]
