const translations = {
    th: {
        title: "ร้านนมสดทำจากนมสด สด - ร้านนมกลางคืน นั่งชิล แฮงก์เอาต์",
        nav_home: "หน้าแรก",
        nav_menu: "เมนูแนะนำ",
        nav_vibe: "บรรยากาศ",
        nav_contact: "ติดต่อเรา",
        btn_delivery: "สั่งเดลิเวอรี่",
        hero_title_1: "ร้านนมสดทำจากนมสด สด",
        hero_title_2: "เปิดตี้",
        hero_subtitle: "จุดเช็คอินความอร่อยยามค่ำคืน นมสดแท้ ขนมปังปิ้งฉ่ำๆ บรรยากาศสุดชิล",
        btn_view_menu: "ดูเมนูทั้งหมด",
        btn_directions: "เส้นทางมาร้าน",
        menu_desc: "เมนูเด็ดที่ใครมาก็ต้องสั่ง หวาน มัน กลมกล่อม",
        menu_1_title: "ปังปิ้งแยม",
        menu_1_desc: "ความหวานที่ลงตัว สดชื่นตื่นเต็มตา",
        menu_2_title: "เฟรนช์ฟรายส์",
        menu_2_desc: "ขนมปังปิ้งกรอบนอกนุ่มใน หอมกรุ่น",
        menu_3_title: "นมเย็น",
        menu_3_desc: "อร่อยฟินจนต้องบอกต่อ",
        menu_4_title: "ปังปิ้งช็อกโกแลต",
        menu_4_desc: "เติมความสดชื่นยามค่ำคืน",
        menu_5_title: "ปังปิ้งไมโล",
        menu_5_desc: "แบ่งปันความอร่อยกับเพื่อนๆ",
        menu_6_title: "ปังเย็น",
        menu_6_desc: "เย็นเจี๊ยบชื่นใจ ดับกระหาย",
        vibe_desc: "บรรยากาศชิลๆ แสงสีสุดเท่ ถ่ายรูปมุมไหนก็ปัง",
        footer_desc: "ร้านนมสุดชิลขวัญใจวัยรุ่น เปิดดึก นมอร่อย ขนมปังปิ้งเยี่ยม",
        footer_hours_title: "เวลาเปิด-ปิด",
        footer_hours_desc: "เปิดทุกวัน 17:00 - 24:00 น.",
        footer_contact_title: "ติดต่อเรา / สั่งอาหาร",
        btn_map: "ดูแผนที่ร้าน (Google Maps)",
        btn_line: "แอดไลน์ / ติดต่อเรา",
        footer_copyright: "ร้านนมสดทำจากนมสด สด"
    },
    en: {
        title: "Fresh Milk Cafe - Night Vibe & Hangout",
        nav_home: "Home",
        nav_menu: "Signature Menu",
        nav_vibe: "Atmosphere",
        nav_contact: "Contact Us",
        btn_delivery: "Order Delivery",
        hero_title_1: "Fresh Milk Cafe ",
        hero_title_2: "Party Time",
        hero_subtitle: "Your nighttime delicious checkpoint. Authentic fresh milk, juicy toasts, and a chill vibe.",
        btn_view_menu: "View All Menus",
        btn_directions: "Get Directions",
        menu_desc: "Must-try items. Sweet, creamy, and perfectly blended.",
        menu_1_title: "Jam Toast",
        menu_1_desc: "Perfect sweetness to wake you up.",
        menu_2_title: "French Fries",
        menu_2_desc: "Crispy on the outside, soft on the inside toast.",
        menu_3_title: "Pink Milk",
        menu_3_desc: "So delicious you have to tell your friends.",
        menu_4_title: "Chocolate Toast",
        menu_4_desc: "Refresh your night.",
        menu_5_title: "Milo Toast",
        menu_5_desc: "Share the deliciousness with friends.",
        menu_6_title: "Shaved Ice Dessert",
        menu_6_desc: "Ice cold and thirst quenching.",
        vibe_desc: "Chill atmosphere, cool lights, perfect for photos.",
        footer_desc: "Teen's favorite chill milk cafe. Open late, great milk, awesome toast.",
        footer_hours_title: "Opening Hours",
        footer_hours_desc: "Open Daily 17:00 - 24:00",
        footer_contact_title: "Contact / Order",
        btn_map: "View Map (Google Maps)",
        btn_line: "Add LINE / Contact Us",
        footer_copyright: "Fresh Milk Cafe"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle icon between bars and times
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.menu-card, .gallery-img, .section-title, .section-desc');
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // --- Language Switcher ---
    const langBtns = document.querySelectorAll('.lang-btn');
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state of buttons
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Get selected language
            const lang = btn.getAttribute('data-lang');
            
            // Update all elements with data-i18n attribute
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[lang] && translations[lang][key]) {
                    if (el.tagName.toLowerCase() === 'title') {
                        document.title = translations[lang][key];
                    } else {
                        el.textContent = translations[lang][key];
                    }
                }
            });
            
            // Update HTML lang attribute
            document.documentElement.lang = lang;
        });
    });
    
});
