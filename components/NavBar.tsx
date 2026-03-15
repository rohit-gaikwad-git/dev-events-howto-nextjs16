import React from 'react'
import Link from "next/link";
import Image from "next/image";

const NavBar = () => {
    return (

        <header>
            <nav>
                <Link href="/" className="logo">
                    <Image src="/icons/logo.png" alt="logo" width={24} height={24} />
                    <p>DevEvent</p>
                </Link>
                <ul>
                    <li><Link href="/">About</Link></li>
                    <li><Link href="/">Events</Link></li>
                    <li><Link href="/">Create Event</Link></li>
                </ul>
            </nav>
        </header>
    )
}
export default NavBar
