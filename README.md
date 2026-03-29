# ASIM v2 (Admin Stock and Income Manager)


ระบบจัดการบัญชีและรายรับส่วนตัว

## ฟีเจอร์หลัก
- **Income**: บันทึกและสรุปรายรับ (รายวัน/เดือน/ปี)
- **Stock**: จัดการข้อมูลบัญชี แยกสถานะ ปกติ/ตาย พร้อมตัวนับการใช้งาน
- **Bulk Import**: นำเข้าข้อมูลจำนวนมากผ่านการคัดลอก/วาง
- **Auth**: ระบบล็อกอินด้วยรหัสผ่าน

## เทคโนโลยี
- **Framework**: Next.js (App Router)
- **Database**: PostgreSQL + Drizzle ORM
- **Styling**: Tailwind CSS + Lucide Icons

## วิธีติดตั้ง
1. `npm install`
2. ตั้งค่าไฟล์ `.env` (DATABASE_URL, ADMIN_PASSWORD)
3. `npx drizzle-kit push`
4. `npm run dev`

# PREVIEW
![Preview 1](/public/preview/preview_1.png)
![Preview 2](/public/preview/preview_2.png)
![Preview 3](/public/preview/preview_3.png)
