'use client'
import Image from 'next/image';
import menu from '../../../public/images/openmenu.svg';
import bell from '../../../public/images/bell.svg';
import avtar from '../../../public/images/avatar.png';
import { FaChevronDown } from "react-icons/fa";
import '../../../public/style/onboarding.css';
export default function Header({ toggleSidebar }) {
  return (
    <header className="header">
      <div className='header_left'>
        <Image src={menu} alt="Menu Bar" className="menu" onClick={toggleSidebar}  style={{cursor:"pointer"}}/>
        <p>Welcome to AcadAlly</p>
      </div>
      <div className="user-info">
        <Image src={bell} alt="Bell" className="bell_logo" />
        <Image src={avtar} alt="User Avatar" className="user-avatar" />
        <p>John Doe</p>
        <FaChevronDown />
      </div>
    </header>
  );
}
