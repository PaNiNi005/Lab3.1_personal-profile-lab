import React, { useState } from 'react';
import './ProfileCard.css';

function ProfileCard({ profile }) {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [viewCount, setViewCount] = useState(0);
    const [favoriteHobbies, setFavoriteHobbies] = useState([]);
    const [showContactForm, setShowContactForm] = useState(false);
    const [contactData, setContactData] = useState({ name: '', email: '', message: '' });

    // Toggle theme
    const toggleTheme = () => setIsDarkMode(!isDarkMode);

    // Avatar initials
    const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase();

    // Click card => increment view count
    const handleCardClick = () => setViewCount(viewCount + 1);

    // Toggle favorite hobby
    const toggleFavoriteHobby = (hobby) => {
        setFavoriteHobbies(prev => 
            prev.includes(hobby) ? prev.filter(h => h !== hobby) : [...prev, hobby]
        );
    };

    // Show contact form instead of alert
    const handleContactClick = (e) => {
        e.stopPropagation();
        setShowContactForm(!showContactForm);
    };

    // Handle contact form submit
    const handleFormSubmit = (e) => {
        e.preventDefault();
        alert(`ส่งข้อความถึง ${profile.name}\nName: ${contactData.name}\nEmail: ${contactData.email}\nMessage: ${contactData.message}`);
        setContactData({ name: '', email: '', message: '' });
        setShowContactForm(false);
    };

    const cardClassName = `profile-card ${isDarkMode ? 'dark-mode' : ''}`;

    return (
        <div className={cardClassName} onClick={handleCardClick}>
            {/* View counter */}
            <div className="view-counter">👁️ Views: {viewCount}</div>

            <div className="profile-header">
                <button className="theme-toggle" onClick={(e) => { e.stopPropagation(); toggleTheme(); }}>
                    {isDarkMode ? '🌙' : '☀️'}
                </button>

                <div className="profile-avatar">{getInitials(profile.name)}</div>
                <h1 className="profile-name">{profile.name}</h1>
                <div className="student-id">{profile.studentId}</div>
            </div>

            <div className="profile-info">
                <div className="info-item">
                    <div className="info-label">สาขา</div>
                    <div className="info-value">{profile.major}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">ชั้นปี</div>
                    <div className="info-value">{profile.year}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">อายุ</div>
                    <div className="info-value">{profile.age} ปี</div>
                </div>
                <div className="info-item">
                    <div className="info-label">เกรด</div>
                    <div className="info-value">
                        {profile.gpa.toFixed(2)} {profile.gpa >= 3.5 && '🌟'}
                    </div>
                </div>
            </div>

            {/* Achievements */}
            <div className="profile-section">
                <h3>🏆 Achievements</h3>
                <div className="achievements">
                    {profile.gpa >= 3.5 && <span className="achievement-badge">🌟 เกียรตินิยม</span>}
                    {profile.skills.length >= 5 && <span className="achievement-badge">💪 Multi-skilled</span>}
                    {profile.hobbies.length >= 3 && <span className="achievement-badge">🎯 Hobbyist</span>}
                </div>
            </div>

            {/* Hobbies */}
            <div className="profile-section">
                <h3>🎯 งานอดิเรก</h3>
                <ul className="hobbies-list">
                    {profile.hobbies.map((hobby, index) => (
                        <li
                            key={index}
                            className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
                            onClick={(e) => { e.stopPropagation(); toggleFavoriteHobby(hobby); }}
                        >
                            {hobby} {favoriteHobbies.includes(hobby) && '💖'}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Skills */}
            <div className="profile-section">
                <h3>💻 ทักษะ</h3>
                <div className="skills">
                    {profile.skills.map((skill, index) => (
                        <div key={index} className="skill-tag" onClick={(e) => { e.stopPropagation(); alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`); }}>
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Social Links */}
            {profile.socialLinks && profile.socialLinks.length > 0 && (
                <div className="profile-section">
                    <h3>🌐 Social Media</h3>
                    <div className="social-links">
                        {profile.socialLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {link.platform}
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Contact Button */}
            <button className="contact-button" onClick={handleContactClick}>
                📧 ติดต่อ {profile.name}
            </button>

            {/* Contact Form */}
            {showContactForm && (
                <div className="contact-form">
                    <form onSubmit={handleFormSubmit}>
                        <input
                            type="text"
                            placeholder="Your Name"
                            value={contactData.name}
                            onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            value={contactData.email}
                            onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                            required
                        />
                        <textarea
                            placeholder="Your Message"
                            value={contactData.message}
                            onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                            required
                        />
                        <button type="submit">ส่งข้อความ</button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default ProfileCard;
