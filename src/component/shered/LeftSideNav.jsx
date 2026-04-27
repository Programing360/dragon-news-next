"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const LeftSideNav = ({href, children}) => {
    const pathName = usePathname()
        const isActive = pathName === href
    return (
        <div>
             <Link href={href} className={` ${isActive ? "border p-2 block border-purple-500 " : "" }`}>{children}</Link>
        </div>
    );
};

export default LeftSideNav;