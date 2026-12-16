import React from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark">
            <Gamepad2 size={17} />
          </span>
          <span>
            lay<span>base</span>
            <i>.</i>
          </span>
        </Link>
        <span>Играй. Поддерживай. Развивайся.</span>
        <span>© 2025 LAYBASE</span>
      </div>
    </footer>
  );
}
