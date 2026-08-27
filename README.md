# PaoPortfilo

Next.js app và Sanity Studio được chạy chung trong một dự án.

## Cài đặt

```bash
npm install
```

## Phát triển

Chạy toàn bộ website và Sanity Studio bằng một lệnh:

```bash
npm run dev
```

- Website: <http://localhost:3000>
- Sanity Studio: <http://localhost:3000/studio>

## Production

Build và chạy thử bản production bằng một lệnh:

```bash
npm run preview
```

Hoặc chạy riêng từng bước:

```bash
npm run build
npm run start
```

`npm run build` tự động tạo lại Sanity schema types trước khi Next.js build, sau đó chuẩn bị static assets trong `.next/standalone`. `npm run start` chạy trực tiếp standalone server đã tạo.

## Docker trên Linux

Docker image được build hoàn toàn trong Linux container, không cần chạy `npm install` hoặc `npm run build` trên host.

Build và chạy bằng một lệnh:

```bash
docker compose up -d --build
```

Hoặc dùng script triển khai tương tự repo `fe-paopizza`:

```bash
sh build.sh
```

Sau khi container khởi động:

- Website: <http://localhost:3000>
- Sanity Studio: <http://localhost:3000/studio>

Đổi cổng public nếu cổng 3000 đang được sử dụng:

```bash
HOST_PORT=8080 docker compose up -d --build
```

Kiểm tra và dừng container:

```bash
docker compose ps
docker compose logs -f
docker compose down
```

`NEXT_PUBLIC_SANITY_PROJECT_ID` mặc định là `y6465qto` và dataset mặc định là `production`. Có thể truyền giá trị khác trong môi trường trước khi build image.
