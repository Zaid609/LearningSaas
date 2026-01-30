'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation';
import { use } from 'react';

const navItemsData = [
    { label: 'Home', href: '/' },
    { label: 'Companions', href: '/companions' },
    { label: 'My Journey', href: '/my-journey' },

];

const NavItems = () => {
    const pathname = usePathname();

  return (
    <nav className='flex items-center gap-4'>
        {navItemsData.map(({label, href} ) => (
            <Link href={href} key={label} className={pathname === href ? 'text-primary font-semibold' : 'text-gray-600 hover:text-gray-800'}>
                {label}
            </Link>
        ))}
      
    </nav>
  )
}

export default NavItems
