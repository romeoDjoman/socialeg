FROM node:22-alpine

# Set execution context
WORKDIR /opt/

# Install sharp dependencies (vips)
RUN apk update && apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev nasm bash vips-dev git

# Install dependencies first for Docker caching advantage
COPY package.json package-lock.json ./
ENV SHARP_IGNORE_GLOBAL_LIBVIPS=1
RUN npm install
ENV PATH /opt/node_modules/.bin:$PATH

WORKDIR /opt/app
COPY . .
RUN npm run build

# Default Strapi port
EXPOSE 1337

CMD ["npm", "run", "develop"]
