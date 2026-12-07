import './Button.css';
import { Link } from 'react-router-dom'

function getContrastColor(hexColor) {
  if (!hexColor || !hexColor.startsWith('#')) return '#ffffff'; // Fallback
  
  // Remove # if present and parse RGB
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Calculate relative luminance
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  
  // If luminance is bright, return black text; otherwise return white text
  return yiq >= 128 ? '#000000' : '#ffffff';
}

export default function Button({ text, color, link }) {
    if (link.includes('https://')) {
        return (
            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="button"
                style={{ background: color, color: getContrastColor(color)}}
            >
                {text}
            </a>
        )
    }

    return (
        <Link 
            to={link} 
            className="button"
            style={{ background: color, color: getContrastColor(color)}}
        >
            {text}
        </Link>
    )
}