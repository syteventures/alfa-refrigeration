import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappLink, WA_GENERAL } from '../lib/contact.js';

// Floating WhatsApp shortcut, bottom-right, shown on phones and small tablets only (CSS).
export default function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href={whatsappLink(WA_GENERAL)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Alfa on WhatsApp"
      title="WhatsApp Alfa"
    >
      <FaWhatsapp size={32} aria-hidden="true" />
    </a>
  );
}
