function Contact() {
  return (
    <main style={{ padding: '2rem' }}>
      <h2>Contact Us</h2>
      <form>
        <input type="text" placeholder="Your Name" required /><br />
        <input type="email" placeholder="Your Email" required /><br />
        <textarea placeholder="Your Message" rows="5" required></textarea><br />
        <button type="submit">Send</button>
      </form>
    </main>
  );
}

export default Contact;