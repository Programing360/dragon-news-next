import Link from 'next/link';
import React from 'react';
import userIcon from '../assets/user.png'
import Image from 'next/image';
import NavLink from './shered/NavLink';
const Navbar = () => {
    return (
        <div className='flex justify-between items-center container mx-auto'>
            <div></div>
            <div className='flex gap-3'>
                <NavLink href='/'>Home</NavLink>
                <NavLink href='/about'>About</NavLink>
                <NavLink href='/career'>Career</NavLink>
            </div>
            <div className='flex items-center gap-3'>
                <Image src={userIcon} alt='user icon' width={30} height={30}></Image>
                <Link href={'/login'}><button className='btn'>Login</button></Link>
            </div>
        </div>
    );
};

export default Navbar;