# HBV Fibrosis Calculator

เครื่องมือช่วยประเมินระยะพังผืดตับ (APRI & FIB-4) และแนวทางตัดสินใจการรักษาผู้ป่วยไวรัสตับอักเสบบีเรื้อรัง (Clinical Decision Support) พัฒนาโดย พญ.อมลวรรณ มณีไชยวุฒิ

- **Production URL:** https://hbv-fibrosis-calculator.vercel.app/
- **Architecture:** ทำงานแบบ Client-Side 100% บนเบราว์เซอร์ ไม่มีการส่งข้อมูลผู้ป่วยออกนอกเครื่อง และไม่ใช้ Backend หรือ API Key ใด ๆ

## Local Development

**Prerequisites:** Node.js & npm

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
3. Type-check & build production bundle:
   ```bash
   npm run lint && npm run build
   ```

## Medical Safety Notice

สูตรคำนวณ APRI, FIB-4, เกณฑ์ Cut-off และเงื่อนไขแผนภาพการตัดสินใจถูกกำหนดตามแนวทางเวชปฏิบัติที่ยืนยันโดยแพทย์ผู้พัฒนา ห้ามแก้ไขเกณฑ์ทางคลินิกโดยไม่ได้รับการยืนยันจากแพทย์เจ้าของงาน
