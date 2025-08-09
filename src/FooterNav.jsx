import React from 'react';
import { Link } from 'react-router-dom';
import './FooterNav.css';

const pages = [
  { path: '/topic1', label: 'AI & Machine Learning' },
  { path: '/topic2', label: 'Web Development' },
  { path: '/topic3', label: 'Travel & Adventure' },
  { path: '/topic4', label: 'Music & Art' },
  { path: '/topic5', label: 'Health & Fitness' },
  { path: '/topic6', label: 'Science & Space' },
  { path: '/topic7', label: 'History & Culture' },
  { path: '/topic8', label: 'Books & Literature' },
  { path: '/topic9', label: 'Food & Cooking' },
  { path: '/topic10', label: 'Personal Growth' },
];

export default function FooterNav() {
  return (
    <footer className="footer-nav">
      <nav>
        <ul>
          {pages.map(page => (
            <li key={page.path}>
              <Link to={page.path}>{page.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
