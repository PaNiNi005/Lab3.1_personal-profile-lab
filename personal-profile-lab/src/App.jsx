import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
    // ข้อมูลโปรไฟล์ตัวอย่าง
    const sampleProfile = {
        name: "Ratjikarn kaungkham ",
        studentId: "67543210063-3",
        major: "วิศวกรรมซอฟต์แวร์",
        year: 2,
        age: 19,
        gpa: 3.58,
        email: "PaNiNi_PN12@live.rmutl.ac.th",
        hobbies: [
            "เขียนโค้ด",
            "เล่นเกม",
            "ดูหนัง",
            "ฟังเพลง",
            "อ่านหนังสือ",
            "ทำอาหาร",
            "นอนหลับ",
            "ว่ายนำ้",
            "ช็อปปิ้ง",
            "เต้น"
        ],
       skills: [
    "JavaScript",
    "React.js",
    "HTML/CSS",
    "Python",
    "Git",
    "Node.js",
    "SQL",
    "Express.js",
    "MongoDB"
],
        socialLinks: [
        { platform: "GitHub", url: "https://github.com/PaNiNi005" },
        { platform: "LinkedIn", url: "https://linkedin.com/in/PaNiNi005" },
        { platform: "Instagram", url: "https://instagram.com/PaNiNi005" },
      { platform: "facebook", url: "https://facebook.com/PaNiNi005" },
    ]

    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
            padding: '20px'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ 
                    color: '#333', 
                    fontSize: '32px',
                    margin: '20px 0'
                }}>
                    🎓 Personal Profile Card
                </h1>
                <p style={{ color: '#666', fontSize: '16px' }}>
                    Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
                </p>
            </div>
            
            <ProfileCard profile={sampleProfile} />
        </div>
    );
}

export default App;