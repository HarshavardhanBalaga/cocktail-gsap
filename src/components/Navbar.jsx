'use client'
import Link from 'next/link'
import React from 'react'
import { navLinks } from '@/constants'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'


gsap.registerPlugin(ScrollTrigger);
const Navbar = () => {

    useGSAP(()=> {
        const navTween = gsap.timeline({
            trigger: 'nav',
            start: 'bottom top'
        })
        
        navTween.fromTo('nav',{
            backgroundColor: 'transparent' },
            {backgroundColor: "#00000050",
                backgroundFFilter: "blur(10px)",
                duration: 1,
                ease: "power1.inOut",
                scrollTrigger: {
                    trigger: 'body',
                    start: "top+=100 top",
                    toggleActions: "play reverse play reverse"
                }
            }
        ) 
    });
        
  return (
    
        <nav>
            <div>
                <Link href={"#home"} className='flex items-center gap-2' >
                    <Image src="/images/logo.png" alt="logo" width={30} height={30} />
                    <p>Harsha Cocktail</p>
                </Link>

                <ul>
                    {navLinks.map((link) => (
                        <li key={link.id}>
                           <a href={`#${link.id}`}>{link.title}</a> 
                        </li>
                    ))}
                </ul>
            </div>
        </nav> 
    
  )
}

export default Navbar