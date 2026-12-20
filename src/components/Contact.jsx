import './Contact.css'

function Contact() {
  return (
    <section id="contact">
      <div className="contact">
        <h2 className="section-title">Связаться</h2>
        <div className="contact-links">
          <a
            href="https://t.me/tnsy4m"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            Telegram: @tnsy4m
          </a>
          <a
            href="https://www.youtube.com/@CHILL_OVE4KI"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            Youtube: @CHILL_OVE4KI
          </a>
          <a
            href="https://www.tiktok.com/@chill_ove4ki"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            TikTok: @chill_ove4ki
          </a>
          <a href="mailto:vilanger321@gmail.com" className="contact-item">
            Email: vilanger321@gmail.com
          </a>
        </div>
        <a
          href="https://t.me/tnsy4m"
          target="_blank"
          rel="noopener noreferrer"
          className="btn contact-btn"
        >
          Написать в Telegram
        </a>
      </div>
    </section>
  )
}

export default Contact
