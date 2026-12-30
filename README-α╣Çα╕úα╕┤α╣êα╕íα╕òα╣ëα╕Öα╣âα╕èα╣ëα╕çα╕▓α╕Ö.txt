GOODPLOT — เว็บไซต์ประกาศที่ดิน (JSON ONLY)
============================================

ชุดนี้ไม่มีระบบหลังบ้าน ไม่มีฐานข้อมูลออนไลน์ และไม่ต้องใช้ Google Apps Script
แก้ไขประกาศทั้งหมดได้ที่ data/properties.json แล้วอัปโหลดโฟลเดอร์ goodplot ทั้งโฟลเดอร์ขึ้นโฮสติ้ง

ไฟล์สำคัญ
- index.html                 หน้าเว็บไซต์และรายการประกาศ
- detail.html                หน้าแสดงรายละเอียดประกาศ
- data/properties.json       ข้อมูลประกาศทั้งหมด (แก้ไข/เพิ่มรายการที่นี่)
- data/property-template.json ตัวอย่างโครงสร้างสำหรับประกาศใหม่
- images/properties/         รูปภาพประกาศ
- videos/                    วิดีโอประกาศ

วิธีเพิ่มประกาศ
1) เปิด data/properties.json ด้วย VS Code หรือโปรแกรมแก้ไขข้อความ
2) คัดลอก object ของประกาศหนึ่งรายการ แล้ววางเพิ่มก่อน ] ปิดท้าย โดยคั่นแต่ละรายการด้วย comma
3) เปลี่ยน id ให้ไม่ซ้ำ เช่น GOODPLOT-009
4) แก้ title, province, district, subdistrict, pricePerRai, areaRai, description และ features
5) ใส่รูปใน images/properties/ แล้วระบุ path ใน images เช่น "images/properties/land-009-1.webp"
6) ใส่รูปหลายรูปได้โดยเพิ่ม path ใน images หลายรายการ
7) ถ้าต้องการวิดีโอ ให้เพิ่ม media เช่น {"type":"video","src":"videos/land-009.mp4","poster":"images/properties/land-009-poster.jpg"}
8) บันทึก JSON แล้วตรวจสอบ comma และเครื่องหมาย quote ให้ครบ

ฟิลด์ที่ใช้
- id: รหัสประกาศ ต้องไม่ซ้ำ
- title: ชื่อประกาศ
- province / district / subdistrict: จังหวัด / อำเภอ / ตำบล
- pricePerRai: ราคาเป็นตัวเลข ไม่ต้องใส่ comma หรือคำว่า บาท
- areaRai, areaNgan, areaSquareWa: เนื้อที่ (ถ้าไม่ทราบใส่ null)
- features: รายการจุดเด่น เป็น array ของข้อความ
- description: รายละเอียด
- images: array ของ path รูปภาพ
- media: (ไม่บังคับ) รูปหรือวิดีโอ เช่น {"type":"image","src":"images/properties/photo.webp"}
- status: available, reserved หรือ sold
- facebookUrl: ลิงก์โพสต์ต้นฉบับ (ไม่บังคับ)
- createdAt: วันที่ YYYY-MM-DD

ข้อควรทราบ
- หน้าเว็บโหลด JSON ด้วย fetch จึงต้องเปิดผ่านเว็บโฮสติ้ง (เช่น Netlify) ไม่ใช่เปิด index.html ด้วย file://
- อัปโหลดโฟลเดอร์ goodplot ทั้งหมด ไม่ใช่เฉพาะ index.html
- รูปและวิดีโอทุกไฟล์ต้องอยู่ใน path ที่ระบุใน JSON
- แผนที่จะค้นหาจากชื่อตำบล/อำเภอ/จังหวัด หากต้องการหมุดตรงจุด ให้เพิ่มพิกัด GPS และพัฒนาฟิลด์พิกัดเพิ่มเติม
- รายการเริ่มต้น 3 รายการเป็นข้อมูลตั้งต้นจากชุด GOODPLOT ที่มีอยู่ ตรวจสอบราคา/สถานะ/รูปภาพก่อนเผยแพร่จริง
- วิดีโอตัวอย่างในชุดอาจไม่ใช่วิดีโอจริงของทุกแปลง โปรดเปลี่ยนหรือลบออกก่อนเผยแพร่

Deploy ด้วย Netlify (แบบง่าย)
1) เข้า https://app.netlify.com/ และลงชื่อเข้าใช้
2) ไปที่ Add new site > Deploy manually (หรือหน้า Sites แล้วลากโฟลเดอร์)
3) ลากโฟลเดอร์ goodplot ที่มี index.html อยู่ข้างในลงในพื้นที่อัปโหลด
4) รอจน Deploy เสร็จ แล้วเปิด URL ที่ Netlify ให้มา
5) เมื่อแก้ JSON หรือเพิ่มรูป/วิดีโอ ให้ลากโฟลเดอร์ goodplot เวอร์ชันล่าสุดไป Deploy ใหม่

ติดต่อ GOODPLOT
064-163-8964 (อาติ๋ว)
097-242-9655 (นิว)
LINE ID: jiralux1234
https://line.me/R/ti/p/~jiralux1234
