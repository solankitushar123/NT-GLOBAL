import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { PhoneIcon, MailIcon, PinIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-forest-950 text-cream-100/70">
      <div className="py-18 pt-16 pb-12">
        <div className="max-w-[1240px] mx-auto px-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] gap-10">
          <div>
            <img src={logo} alt="NT Global Exports" className="h-14 w-auto rounded-[10px] mb-4.5" />
            <p className="text-sm max-w-[34ch]">Premium agro ingredients — sourced across Madhya Pradesh, manufactured in-house, supplied for export and domestic markets.</p>
            <div className="flex gap-2.5 mt-5">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-[38px] h-[38px] border border-white/20 rounded-full flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-forest-950 transition-colors">
                <InstagramIcon />
              </a>
              <a href="https://wa.me/919713318696" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-[38px] h-[38px] border border-white/20 rounded-full flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-forest-950 transition-colors">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-cream-100 font-body text-[13px] tracking-[0.1em] uppercase mb-4.5">Company</h4>
            <ul className="space-y-2.5">
              <li><Link to="/company" className="text-[14.5px] hover:text-gold-400 transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-[14.5px] hover:text-gold-400 transition-colors">Our Products</Link></li>
              <li><Link to="/contact" className="text-[14.5px] hover:text-gold-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream-100 font-body text-[13px] tracking-[0.1em] uppercase mb-4.5">Products</h4>
            <ul className="space-y-2.5">
              <li><Link to="/products#seeds" className="text-[14.5px] hover:text-gold-400 transition-colors">Raw Seeds</Link></li>
              <li><Link to="/products#grains" className="text-[14.5px] hover:text-gold-400 transition-colors">Grains &amp; Millets</Link></li>
              <li><Link to="/products#rice" className="text-[14.5px] hover:text-gold-400 transition-colors">Rice</Link></li>
              <li><Link to="/products#spices" className="text-[14.5px] hover:text-gold-400 transition-colors">Stone Ground Spices</Link></li>
              <li><Link to="/products#oils" className="text-[14.5px] hover:text-gold-400 transition-colors">Wood Pressed Oils</Link></li>
              <li><Link to="/products#herbs" className="text-[14.5px] hover:text-gold-400 transition-colors">Herbs &amp; Medicinal</Link></li>
              <li><Link to="/products#powders" className="text-[14.5px] hover:text-gold-400 transition-colors">Powders &amp; Blends</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream-100 font-body text-[13px] tracking-[0.1em] uppercase mb-4.5">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-2.5"><PhoneIcon className="text-gold-400 mt-0.5" /><a href="tel:+919713318696" className="text-[14.5px] hover:text-gold-400 transition-colors">+91 97133 18696</a></li>
              <li className="flex items-start gap-2.5"><MailIcon className="text-gold-400 mt-0.5" /><a href="mailto:ntglobelexportindia@gmail.com" className="text-[14.5px] hover:text-gold-400 transition-colors">ntglobelexportindia@gmail.com</a></li>
              <li className="flex items-start gap-2.5"><PinIcon className="text-gold-400 mt-0.5" /><span className="text-[14.5px]">Indore, Bhopal &amp; Betul, Madhya Pradesh, India</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5.5">
        <div className="max-w-[1240px] mx-auto px-7 flex flex-col sm:flex-row justify-between items-center gap-2.5 text-[12.5px]">
          <p>&copy; {year} NT Global Exports. All rights reserved.</p>
          <p>Site by NT Global Exports</p>
        </div>
      </div>
    </footer>
  );
}
