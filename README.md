# Food App Backend

Backend API cho ứng dụng **Food App**, được xây dựng bằng **Node.js**, **Express**, **Prisma ORM** và **MariaDB**.  
Hỗ trợ các chức năng chính như: **Authentication**, **User**, **Order**, **Food**, **Like / Unlike**, **Rating**, v.v.

---

## <span style="color:#f1c40f"> Tech Stack</span>

- **Node.js** (ESM)
- **Express v5**
- **Prisma ORM**
- **MariaDB**
- **JWT Authentication**
- **bcrypt** – hash password
- **dotenv** – environment variables
- **nodemon** – development hot reload

---

## <span style="color:#f1c40f"> Project Structure</span>

```txt
food_app/
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── common/
│   │   ├── constants/
│   │   ├── exceptions/
│   │   ├── helpers/
│   │   ├── middlewares/
│   │   └── utils/
│   │
│   ├── controllers/
│   ├── database/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── app.js
│
├── server.js
├── .env
├── .env.example
├── package.json
├── package-lock.json
└── README.md
```

## <span style="color:#f1c40f"> Setup Project</span>
1. Chuẩn bị database:
- Chạy file SQL: buoi4.sql
- Đảm bảo database đã được tạo trước

2. Environment Variables:
- Tạo file .env dựa trên .env.example
- Cấu hình thông tin database & JWT

3. Cài đặt & đồng bộ Prisma:
- npm ci
- npm run prisma

4. Chạy project local:
- npm run dev
- Server mặc định chạy tại: http://localhost:3000

5. Test API:
- Import file Cybersoft-Homework.postman-collection.json vào Postman
- Sử dụng các request có sẵn để test API

## <span style="color:#f1c40f"> API Homework</span>
**Authencation**
Postman Folder: Cybersoft Homework → Auth
- Register: POST -> Register
- Login: POST -> Login

**Xử lý Like Nhà Hàng**
Postman Folder: Cybersoft Homework → User Info → Like
- Like nhà hàng: POST → Like Res
- Unlike nhà hàng: DELETE → Unlike Res
- Lấy danh sách like theo User: GET → Liked --- Filter theo nhà hàng: { "res_id": res_id }
- Lấy danh sách like theo Nhà Hàng: GET → Cybersoft Homework → Restaurant → List Like --- Filter theo user: { "user_id": "USER_ID" }

**Xử lý Đánh Giá Nhà Hàng**
Postman Folder: Cybersoft Homework → User Info → Rate
- Thêm đánh giá: POST → Create Rate
- Sửa đánh giá: PUT → Edit Rate
- Lấy danh sách đánh giá theo User: GET → Ratings --- Filter theo nhà hàng: { "res_id": res_id }
- Lấy đánh giá theo Nhà Hàng: GET → Restaurant → List Rate --- Filter theo user: { "user_id": "USER_ID" }

**User Đặt Món (Order)**
Postman Folder: Cybersoft Homework → User Info → Order
- Tạo Order: POST → Order
- Lấy danh sách Order theo User: GET → Order
- Lấy Order theo Code & User: GET → Order

## <span style="color:#f1c40f"> NOTE </span>
- Password được hash bằng bcrypt
- Sử dụng JWT cho authentication
- Không commit file .env
- Validate input trước khi xử lý nghiệp vụ

## <span style="color:#f1c40f"> AUTHOR </span>
- Project: Food App Backend
- Purpose: Cybersoft Homework
- Author: NguyenQuoc19