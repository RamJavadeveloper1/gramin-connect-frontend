import React from 'react';

const Footer = () => (
  <footer className="footer text-center py-3 mt-5">
    <small className="text-muted">
      &copy; {new Date().getFullYear()} Gramin Connect
    </small>
  </footer>
);

export default Footer;