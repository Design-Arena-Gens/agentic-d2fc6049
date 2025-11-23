export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Orion Learning Technologies</span>
      <nav>
        <a href="#features">Features</a>
        <a href="#coach">Coach</a>
        <a href="#resources">Resources</a>
      </nav>
    </footer>
  );
}
