/* Safe or Risky? - Scenario Data */
const SCENARIOS = [
  // ========== ROUND 1: การเชื่อมต่อและเครือข่าย ==========
  {
    id: 1,
    round: 1,
    icon: "📶",
    image: "assets/sc_01_public_wifi_1777014513275.png",
    behavior: "เชื่อมต่อ Wi-Fi สาธารณะฟรีที่ร้านกาแฟ เพื่อเข้าสู่ระบบธนาคารออนไลน์",
    answer: "risky",
    category: "network",
    explanation: "Wi-Fi สาธารณะไม่ได้เข้ารหัสข้อมูล แฮกเกอร์สามารถดักจับข้อมูลด้วย Man-in-the-Middle Attack ได้ โดยเฉพาะข้อมูลทางการเงิน",
    tip: "ใช้ Mobile Data หรือ VPN เมื่อต้องทำธุรกรรมทางการเงิน และตรวจสอบว่าเว็บไซต์ใช้ HTTPS เสมอ"
  },
  {
    id: 2,
    round: 1,
    icon: "🔗",
    image: "assets/sc_02_https_padlock_1777014530118.png",
    behavior: "ตรวจสอบว่าเว็บไซต์มี HTTPS (รูปกุญแจ) ก่อนกรอกข้อมูลส่วนตัว",
    answer: "safe",
    category: "network",
    explanation: "HTTPS เข้ารหัสข้อมูลระหว่างเบราว์เซอร์กับเซิร์ฟเวอร์ ทำให้คนอื่นไม่สามารถอ่านข้อมูลที่ส่งได้",
    tip: "มองหาไอคอนรูปกุญแจ 🔒 ที่แถบ URL เสมอ โดยเฉพาะเวลากรอกรหัสผ่านหรือข้อมูลบัตรเครดิต"
  },
  {
    id: 3,
    round: 1,
    icon: "📡",
    image: "assets/sc_03_bluetooth_danger_1777014548641.png",
    behavior: "เปิด Bluetooth ไว้ตลอดเวลาแม้ไม่ได้ใช้งาน",
    answer: "risky",
    category: "network",
    explanation: "Bluetooth ที่เปิดค้างไว้อาจถูกโจมตีด้วย Bluesnarfing หรือ Bluebugging ทำให้แฮกเกอร์เข้าถึงข้อมูลหรือควบคุมอุปกรณ์ได้",
    tip: "ปิด Bluetooth เมื่อไม่ใช้งาน และตั้งค่าอุปกรณ์เป็น 'ไม่สามารถค้นหาได้' (Non-discoverable)"
  },
  {
    id: 4,
    round: 1,
    icon: "🔐",
    image: "assets/sc_04_vpn_shield_1777014566667.png",
    behavior: "ใช้ VPN เมื่อเชื่อมต่อ Wi-Fi สาธารณะ",
    answer: "safe",
    category: "network",
    explanation: "VPN เข้ารหัสการเชื่อมต่อทั้งหมด ทำให้แม้จะใช้ Wi-Fi สาธารณะ ข้อมูลก็ยังถูกปกป้อง",
    tip: "เลือกใช้ VPN จากผู้ให้บริการที่น่าเชื่อถือ และหลีกเลี่ยง VPN ฟรีที่อาจเก็บข้อมูลของคุณ"
  },
  {
    id: 5,
    round: 1,
    icon: "🏠",
    image: "assets/sc_05_weak_router_1777014585360.png",
    behavior: "ใช้รหัสผ่าน Wi-Fi ที่บ้านเป็น '12345678'",
    answer: "risky",
    category: "network",
    explanation: "รหัสผ่าน Wi-Fi ที่ง่ายเกินไปทำให้คนแปลกหน้าสามารถเชื่อมต่อเครือข่ายและดักจับข้อมูลในเครือข่ายบ้านของคุณได้",
    tip: "ตั้งรหัสผ่าน Wi-Fi ที่ซับซ้อน ใช้ WPA3 หรือ WPA2 และเปลี่ยนรหัสผ่านเริ่มต้นของ Router"
  },

  // ========== ROUND 2: โซเชียลมีเดียและข้อมูลส่วนตัว ==========
  {
    id: 6,
    round: 2,
    icon: "📱",
    image: "assets/sc_06_id_card_1777014628294.png",
    behavior: "โพสต์รูปบัตรประชาชนลง Social Media เพื่อขอคำปรึกษาเรื่องเอกสาร",
    answer: "risky",
    category: "social",
    explanation: "บัตรประชาชนมีข้อมูลสำคัญ เช่น เลขบัตร 13 หลัก ชื่อ-ที่อยู่ มิจฉาชีพสามารถนำไปสวมรอยทำธุรกรรมหรือเปิดบัญชีปลอมได้",
    tip: "ห้ามโพสต์เอกสารสำคัญบน Social Media หากจำเป็นต้องส่ง ให้ส่งเฉพาะคนที่ไว้ใจและเบลอข้อมูลบางส่วน"
  },
  {
    id: 7,
    round: 2,
    icon: "🔒",
    image: "assets/sc_07_private_profile_1777014645639.png",
    behavior: "ตั้งค่าโปรไฟล์ Social Media เป็น Private (ส่วนตัว)",
    answer: "safe",
    category: "social",
    explanation: "โปรไฟล์ Private จำกัดให้เฉพาะคนที่คุณอนุมัติเท่านั้นที่เห็นข้อมูล ลดความเสี่ยงจากคนแปลกหน้า",
    tip: "ตรวจสอบการตั้งค่าความเป็นส่วนตัวทุก 3-6 เดือน เพราะแพลตฟอร์มอาจเปลี่ยนค่าเริ่มต้น"
  },
  {
    id: 8,
    round: 2,
    icon: "✈️",
    image: "assets/sc_08_boarding_pass_1777014665694.png",
    behavior: "โพสต์ตั๋วเครื่องบินพร้อม Barcode ก่อนเดินทาง",
    answer: "risky",
    category: "social",
    explanation: "Barcode บนตั๋วเครื่องบินมีข้อมูลส่วนตัว เช่น ชื่อ-นามสกุล หมายเลขสมาชิก และรายละเอียดการเดินทาง แฮกเกอร์สามารถนำไปเปลี่ยนแปลงการจองได้",
    tip: "หากอยากแชร์ ให้เบลอ Barcode, QR Code และข้อมูลส่วนตัวก่อนโพสต์"
  },
  {
    id: 9,
    round: 2,
    icon: "👤",
    image: "assets/sc_09_stranger_request_1777014681593.png",
    behavior: "ไม่ยอมรับคำขอเป็นเพื่อนจากคนแปลกหน้าที่ไม่รู้จัก",
    answer: "safe",
    category: "social",
    explanation: "คนแปลกหน้าอาจเป็นบัญชีปลอมที่สร้างขึ้นเพื่อหลอกลวง ขโมยข้อมูล หรือส่งมัลแวร์",
    tip: "ตรวจสอบโปรไฟล์ให้ดีก่อนรับเป็นเพื่อน ดูว่ามีเพื่อนร่วมกันไหม โปรไฟล์สร้างมานานแค่ไหน"
  },
  {
    id: 10,
    round: 2,
    icon: "📍",
    image: "assets/sc_10_location_pin_1777014697367.png",
    behavior: "เช็คอินที่บ้านบน Social Media พร้อมรูปถ่ายหน้าบ้าน",
    answer: "risky",
    category: "social",
    explanation: "การเปิดเผยตำแหน่งบ้านทำให้คนแปลกหน้ารู้ที่อยู่ของคุณ อาจนำไปสู่การสะกดรอย ลักทรัพย์ หรือถูกคุกคาม",
    tip: "หลีกเลี่ยงการเช็คอินที่บ้าน ไม่โพสต์รูปที่เห็นบ้านเลขที่หรือจุดสังเกตใกล้บ้าน"
  },

  // ========== ROUND 3: รหัสผ่าน อีเมล และการดาวน์โหลด ==========
  {
    id: 11,
    round: 3,
    icon: "📧",
    image: "assets/sc_11_phishing_email_1777014790607.png",
    behavior: "คลิกลิงก์ในอีเมลจากธนาคารที่บอกว่า 'บัญชีของคุณถูกล็อก กรุณายืนยันตัวตน'",
    answer: "risky",
    category: "phishing",
    explanation: "นี่คือ Phishing Email! ธนาคารจริงจะไม่ส่งอีเมลให้คลิกลิงก์เพื่อยืนยันตัวตน ลิงก์อาจนำไปสู่เว็บไซต์ปลอมเพื่อขโมยข้อมูล",
    tip: "เปิดเว็บไซต์ธนาคารโดยตรงจากเบราว์เซอร์ ไม่คลิกลิงก์จากอีเมล ตรวจสอบที่อยู่ผู้ส่งอีเมลให้ดี"
  },
  {
    id: 12,
    round: 3,
    icon: "🔑",
    image: "assets/sc_12_password_manager_1777014810492.png",
    behavior: "ใช้ Password Manager สร้างรหัสผ่านที่แตกต่างกันสำหรับแต่ละเว็บไซต์",
    answer: "safe",
    category: "password",
    explanation: "Password Manager ช่วยสร้างและจดจำรหัสผ่านที่ซับซ้อนไม่ซ้ำกัน ป้องกัน Credential Stuffing Attack",
    tip: "เลือก Password Manager ที่น่าเชื่อถือ เช่น Bitwarden, 1Password และเปิดใช้ 2FA เสมอ"
  },
  {
    id: 13,
    round: 3,
    icon: "💾",
    image: "assets/sc_13_sketchy_download_1777014829400.png",
    behavior: "ดาวน์โหลดแอปจากเว็บไซต์ไม่เป็นทางการเพราะได้เวอร์ชัน Pro ฟรี",
    answer: "risky",
    category: "download",
    explanation: "แอปจากแหล่งไม่ทางการมักถูกฝังมัลแวร์ เช่น Trojan, Spyware หรือ Ransomware ที่ขโมยข้อมูลหรือเข้ารหัสไฟล์",
    tip: "ดาวน์โหลดแอปจาก Official Store เท่านั้น (Google Play, App Store) และตรวจสอบรีวิวก่อนติดตั้ง"
  },
  {
    id: 14,
    round: 3,
    icon: "🔄",
    image: "assets/sc_14_system_update_1777014844819.png",
    behavior: "อัปเดตระบบปฏิบัติการและแอปเป็นเวอร์ชันล่าสุดอยู่เสมอ",
    answer: "safe",
    category: "update",
    explanation: "การอัปเดตมักมี Security Patch ที่แก้ไขช่องโหว่ที่แฮกเกอร์อาจใช้โจมตี การไม่อัปเดตเสี่ยงต่อ Zero-Day Attack",
    tip: "เปิดการอัปเดตอัตโนมัติ และอัปเดตทันทีเมื่อมี Critical Security Update"
  },
  {
    id: 15,
    round: 3,
    icon: "🎁",
    image: "assets/sc_15_fake_prize_1777014859086.png",
    behavior: "กรอกข้อมูลส่วนตัวในเว็บไซต์ที่แจกของรางวัลฟรี เพียงแค่กรอก ชื่อ อีเมล เบอร์โทร",
    answer: "risky",
    category: "phishing",
    explanation: "เว็บไซต์แจกของรางวัลฟรีมักเป็นกลลวง เพื่อเก็บข้อมูลส่วนตัวไปขาย หรือใช้ในการส่งสแปมและฟิชชิ่ง",
    tip: "อย่าหลงเชื่อของฟรีบนอินเทอร์เน็ต 'ถ้ามันดีเกินจริง มันมักจะไม่จริง' ตรวจสอบความน่าเชื่อถือของเว็บไซต์เสมอ"
  }
];

const ROUNDS = [
  {
    id: 1,
    title: "การเชื่อมต่อและเครือข่าย",
    subtitle: "Network & Connection Safety",
    icon: "📶",
    description: "ตัดสินใจว่าพฤติกรรมเกี่ยวกับการเชื่อมต่อเครือข่ายเหล่านี้ ปลอดภัยหรือเสี่ยง?",
    color: "#22e8ff"
  },
  {
    id: 2,
    title: "โซเชียลมีเดียและข้อมูลส่วนตัว",
    subtitle: "Social Media & Personal Data",
    icon: "📱",
    description: "ตัดสินใจว่าพฤติกรรมบน Social Media เหล่านี้ ปลอดภัยหรือเสี่ยง?",
    color: "#ff44cc"
  },
  {
    id: 3,
    title: "รหัสผ่าน อีเมล และการดาวน์โหลด",
    subtitle: "Password, Email & Downloads",
    icon: "🔑",
    description: "ตัดสินใจว่าพฤติกรรมเกี่ยวกับรหัสผ่านและการดาวน์โหลดเหล่านี้ ปลอดภัยหรือเสี่ยง?",
    color: "#33ffaa"
  }
];

const KNOWLEDGE_SUMMARY = [
  {
    icon: "📶",
    title: "Network Safety",
    titleTh: "ความปลอดภัยเครือข่าย",
    color: "#22e8ff",
    points: [
      "หลีกเลี่ยงการทำธุรกรรมทางการเงินผ่าน Wi-Fi สาธารณะ",
      "ใช้ VPN เมื่อเชื่อมต่อเครือข่ายที่ไม่น่าเชื่อถือ",
      "ตรวจสอบ HTTPS ก่อนกรอกข้อมูลสำคัญเสมอ",
      "ปิด Bluetooth/Wi-Fi เมื่อไม่ใช้งาน",
      "ตั้งรหัสผ่าน Wi-Fi ที่บ้านให้ซับซ้อน ใช้ WPA3"
    ]
  },
  {
    icon: "📱",
    title: "Social Media Safety",
    titleTh: "ความปลอดภัยบนโซเชียลมีเดีย",
    color: "#ff44cc",
    points: [
      "ไม่โพสต์เอกสารสำคัญ (บัตรประชาชน, ตั๋วเครื่องบิน)",
      "ตั้งค่าโปรไฟล์เป็น Private เสมอ",
      "ไม่รับเพื่อนจากคนแปลกหน้าที่ไม่รู้จัก",
      "ไม่เช็คอินที่บ้านหรือเปิดเผยตำแหน่งที่อยู่อาศัย",
      "ตรวจสอบการตั้งค่าความเป็นส่วนตัวเป็นประจำ"
    ]
  },
  {
    icon: "🔑",
    title: "Account & Download Safety",
    titleTh: "ความปลอดภัยบัญชีและการดาวน์โหลด",
    color: "#33ffaa",
    points: [
      "ใช้ Password Manager สร้างรหัสผ่านไม่ซ้ำ",
      "เปิดใช้ 2FA (Two-Factor Authentication) เสมอ",
      "ไม่คลิกลิงก์จากอีเมลที่น่าสงสัย (Phishing)",
      "ดาวน์โหลดแอปจาก Official Store เท่านั้น",
      "อัปเดตซอฟต์แวร์อยู่เสมอเพื่อปิดช่องโหว่"
    ]
  }
];
