# Giai đoạn build (dùng Node để build app)
FROM node:22-alpine AS build
WORKDIR /app

# Copy file package và cài dependencies
COPY package*.json ./
RUN npm install

# Copy toàn bộ source vào container
COPY . .

# Build sản phẩm ra thư mục dist
RUN npm run build


# Giai đoạn chạy (dùng nginx để serve)
FROM nginx:alpine
# Copy file build sang thư mục web của nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80 (mặc định của nginx)
EXPOSE 80

# Chạy nginx
CMD ["nginx", "-g", "daemon off;"]
