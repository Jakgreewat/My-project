// 1. นำเครื่องมือเชื่อมต่อ Database มาใช้งาน
const mysql = require("mysql2");
// 2. นำเครื่องมือสร้าง Web Server (Backend) มาใช้งาน
const express = require("express");
const app = express();

// 3. ตั้งค่าการเชื่อมต่อฐานข้อมูล (อ้างอิงจาก docker-compose.yml)
const db = mysql.createConnection({
  host: "localhost", // ที่อยู่ฐานข้อมูล คือเครื่องตัวเอง
  port: 3307, // พอร์ตที่ Docker เปิดให้เราเข้า (ฝั่งซ้าย)
  user: "root", // ชื่อผู้ใช้งานตามที่ตั้งใน Docker
  password: "1234", // รหัสผ่านตามที่ตั้งใน Docker
  database: "personnel_eval_db", // ชื่อฐานข้อมูลที่สร้างไว้
});

// 4. สั่งให้ทำการเชื่อมต่อ
db.connect((err) => {
  if (err) {
    console.error("เชื่อมต่อฐานข้อมูลไม่สำเร็จ: " + err.stack);
    return;
  }
  console.log("เชื่อมต่อฐานข้อมูลสำเร็จแล้ว!");
});

// 5. เขียน API ง่ายๆ เพื่อทดสอบดึงข้อมูลจากตาราง users

// 6. กำหนดพอร์ตให้ตัว Backend และเริ่มทำงาน
const BACKEND_PORT = 3000;
app.listen(BACKEND_PORT, () => {
  console.log(`Backend รันอยู่ที่ http://localhost:${BACKEND_PORT}/users`);
});
