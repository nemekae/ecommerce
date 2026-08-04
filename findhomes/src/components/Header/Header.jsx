import "./Header.css";
import { House, Phone, Mail } from "lucide-react";

export const Header = () => {
  return (
    <header className="header">
      <div className="item brand">
        < House className="icon" />
        <span>FindHomes</span>
      </div>
      <div className="item contact">
        < Phone className="icon" />
        <span>+1 234 567 890</span>
      </div>
      <div className="item contact">
        < Mail className="icon" />
        <span>info@findhomes.com</span>
      </div>
    </header>
  );
};