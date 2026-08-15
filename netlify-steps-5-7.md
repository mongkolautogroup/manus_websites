# คู่มือเชื่อม GitHub และ Netlify: ขั้นตอน 5–7

เอกสารนี้ใช้กับเว็บไซต์ **เลขศาสตร์.com** เวอร์ชันปัจจุบัน ซึ่งเป็น React/Vite แบบ static frontend ไม่มีฐานข้อมูลหรือ backend ที่ต้องย้าย จึงควรใช้วิธี **GitHub → Netlify Continuous Deployment** แทนการส่ง Personal Access Token เพื่อให้ทุกครั้งที่มีการ push โค้ด Netlify สร้างและเผยแพร่เวอร์ชันใหม่โดยอัตโนมัติ [1]

> **หลักความปลอดภัย:** ขั้นตอน login, การอนุญาต GitHub App, การเลือก repository และการตั้งค่า DNS เป็นสิทธิ์ของบัญชีผู้ใช้ จึงให้ผู้ใช้ทำด้วยตนเอง ส่วน AI สามารถเตรียมโค้ด ตรวจค่า build ตรวจผล deploy และแก้ปัญหาที่เกิดในโค้ดได้

| สิ่งที่ต้องมี | ใครจัดเตรียม | หมายเหตุ |
|---|---|---|
| บัญชี GitHub | ผู้ใช้ | ใช้สร้างหรือเลือก repository |
| บัญชี Netlify | ผู้ใช้ | สามารถเป็น personal team หรือทีมองค์กร |
| โค้ดเว็บไซต์เวอร์ชันล่าสุด | AI เตรียมได้ | ใช้ checkpoint ปัจจุบันเป็นจุดเริ่มต้น |
| ชื่อ repository และ owner/org | ผู้ใช้ระบุ | ตัวอย่าง `your-account/thai-mobile-numerology` |
| สิทธิ์ติดตั้ง Netlify GitHub App | ผู้ใช้ | เลือกให้เข้าถึงเฉพาะ repository นี้ได้ [1] |

## ขั้นตอนที่ 5 — สร้าง GitHub repository และนำโค้ดขึ้น GitHub

1. เปิดโปรเจกต์ **เลขศาสตร์.com** ใน Management UI ของ Manus แล้วไปที่ **Settings → GitHub** หรือใช้เมนู export code หากปรากฏในโปรเจกต์ของคุณ
2. เลือก GitHub account หรือ GitHub organization ที่จะเป็นเจ้าของ repository จากนั้นกำหนดชื่อ repository เช่น `thai-mobile-numerology` และเลือกว่าจะให้เป็น **Private** หรือ **Public**. สำหรับเว็บเชิงพาณิชย์หรือยังไม่ต้องการเปิดเผย source code ควรเริ่มที่ Private
3. ยืนยันการ export. ระบบจะสร้าง repository และ push โค้ดเวอร์ชันปัจจุบันขึ้น branch หลักให้ จากนั้นเปิด GitHub เพื่อยืนยันว่าเห็นไฟล์สำคัญ เช่น `package.json`, `client/`, `netlify-steps-5-7.md` และไฟล์ configuration ของโปรเจกต์
4. คัดลอก URL ของ repository เก็บไว้ เช่น `https://github.com/OWNER/thai-mobile-numerology`. URL นี้เป็นข้อมูลที่ใช้เลือกโครงการใน Netlify ขั้นตอนถัดไป

**AI ทำได้:** ตรวจว่าโค้ด build ได้, เตรียมเอกสาร, เพิ่มไฟล์ตั้งค่า Netlify เมื่อคุณยืนยันจะ deploy, และช่วยตรวจผลหลัง GitHub export สำเร็จ

**ผู้ใช้ต้องทำเอง:** login GitHub, เลือก account/org, ยืนยันว่าจะสร้าง repository และตัดสินใจเรื่อง Private/Public

## ขั้นตอนที่ 6 — สร้าง Netlify project และเชื่อม GitHub repository

1. เข้า [Netlify](https://app.netlify.com/) แล้ว login ด้วยบัญชีที่ต้องการเป็นเจ้าของเว็บไซต์
2. เลือก team ที่ต้องการใช้จากเมนูทีม. หากเป็นเว็บไซต์ส่วนตัวให้เลือก personal team; หากเป็นของบริษัทให้เลือกทีมองค์กรที่ผู้ใช้มีสิทธิ์สร้าง project
3. กด **Add new project** หรือ **Add new site** แล้วเลือก **Import an existing project** จากนั้นเลือก **GitHub** เป็น Git provider
4. Netlify จะพาไปอนุญาต GitHub App หากยังไม่ได้ติดตั้ง. ทำตามขั้นตอนที่ 7 ก่อน แล้วกลับมาหน้าเลือก repository
5. เลือก repository `thai-mobile-numerology` และเลือก production branch เป็น `main` หรือชื่อ branch หลักที่ repository ใช้งานอยู่
6. กรอกค่า build สำหรับโปรเจกต์นี้ดังตารางด้านล่าง แล้วกด deploy. Netlify จะติดตั้ง dependencies, รัน build และเผยแพร่ URL รูปแบบ `*.netlify.app` ให้

| ช่องตั้งค่าใน Netlify | ค่าสำหรับโปรเจกต์นี้ | ใครตรวจ |
|---|---|---|
| Base directory | เว้นว่าง | AI ตรวจได้ |
| Build command | `pnpm build` | AI ตรวจได้ |
| Publish directory | `dist/public` | AI ตรวจได้ |
| Production branch | `main` ตาม repository | ผู้ใช้เลือก |
| Node version | `22` | AI แนะนำ/ผู้ใช้กำหนดได้ |
| Environment variables | ยังไม่ต้องตั้งสำหรับเวอร์ชัน static นี้ | AI ตรวจได้ |

เมื่อการ deploy แรกเสร็จ ให้เปิด URL ที่ Netlify แจ้งและทดสอบ 3 ส่วน: ช่องกรอกเบอร์ครบ 10 หลัก, การเปิดคำทำนายรายคู่, และหน้าจอมือถือ. หากหน้า build ล้มเหลว ให้ส่งข้อความ error ที่แสดงใน Deploy log ให้ AI ช่วยวิเคราะห์ได้ โดยไม่ต้องส่งรหัสผ่านหรือ token

## ขั้นตอนที่ 7 — อนุญาต Netlify GitHub App แบบจำกัดเฉพาะ repository

Netlify ใช้ GitHub App สำหรับ repository GitHub ใหม่ โดยผู้ใช้สามารถเลือกให้ App เข้าถึงเฉพาะ repository ที่จำเป็น ไม่จำเป็นต้องเปิดสิทธิ์ทุก repository ในบัญชี [1]

1. เมื่อหน้า Netlify เปิด GitHub authorization ให้เลือก GitHub account หรือ organization ที่มี repository เป้าหมาย
2. ในหน้าติดตั้ง Netlify GitHub App ให้เลือก **Only select repositories** ไม่เลือก **All repositories**
3. เลือกเฉพาะ repository `thai-mobile-numerology` แล้วกดยืนยัน install/authorize
4. หาก repository อยู่ใน GitHub organization และไม่เห็นชื่อ repository ให้ตรวจว่าคุณมีสิทธิ์ติดตั้ง App ใน organization นั้น หรือให้ organization owner อนุมัติ App ก่อน
5. กลับไปที่ Netlify แล้ว refresh รายการ repository. เลือก repository ที่อนุญาตไว้และดำเนินการตั้งค่า build ตามขั้นตอนที่ 6
6. ภายหลัง หากต้องการเพิกถอนหรือเปลี่ยนขอบเขตสิทธิ์ ให้เข้า GitHub ที่ **Settings → Applications → Installed GitHub Apps → Netlify → Configure** แล้วเพิ่ม/ลบ repository ได้ [1]

> **ไม่ต้องใช้ Netlify Personal Access Token สำหรับขั้นตอน 5–7 นี้** เพราะ GitHub App ดูแลสิทธิ์เชื่อม repository และ Netlify ทำ continuous deployment ให้อัตโนมัติ. PAT จำเป็นเฉพาะเมื่อคุณเลือก deploy ด้วย Netlify CLI/API หรือระบบ CI ที่ไม่ได้เชื่อม Git [2]

## หลังขั้นตอน 5–7: สิ่งที่ยังต้องทำก่อนเปิดใช้ domain จริง

หลังได้ URL ของ Netlify แล้ว จะเหลืองานที่ AI ช่วยเตรียมและผู้ใช้ยืนยันผ่าน Netlify คือย้าย asset ที่ปัจจุบันอ้างอิง `/manus-storage/...` ไปอยู่ใน static build หรือ storage ที่เข้าถึงได้จาก Netlify, ถอด analytics script ของ Manus หรือเปลี่ยนเป็น analytics ใหม่, เพิ่ม SPA redirect และตรวจ URL จริง. เมื่อทุกอย่างผ่านแล้ว ผู้ใช้จึงเพิ่ม custom domain ที่ Netlify และตั้งค่า DNS ตาม records ที่ Netlify แสดง; HTTPS จะ provision ได้หลัง DNS ชี้ถูกต้อง [3]

## เอกสารอ้างอิง

[1] [Netlify Docs — Repository permissions and linking](https://docs.netlify.com/build/git-workflows/repo-permissions-linking/)

[2] [Netlify Docs — Get started with Netlify CLI](https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/)

[3] [Netlify Docs — Get started with the Netlify API](https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/)
