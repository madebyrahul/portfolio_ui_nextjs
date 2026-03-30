import SectionHeading from '@/components/Helper/SectionHeading'
import { highlights, stats } from '@/data'
import Image from 'next/image'
import React from 'react'

const About = () => {
  return (
    <div className='py-16 bg-gray-100 dark:bg-gray-900'>
        {/* section heading  */}
        <SectionHeading description='Get to know the developer behind the code' title_1='About' title_2='Me' />

        <div className="grid w-[80%] mx-auto lg:grid-cols-2 gap-12 items-center">
            {/* image */}
            <div data-aos="fade-right" data-aos-delay="0" data-aos-anchor-placement="top-center" className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden p-2">
                    <Image
                     src={"/images/user.jpg"}
                     alt="profile"
                     width={700}
                     height={700}
                     className="h-full w-full object-center rounded-xl"
                    />
                </div>
            </div>

            {/* content */}
            <div data-aos="fade-left" data-aos-delay="150" data-aos-anchor-placement="top-center" className="space-y-6">
                <h3 className="text-2xl font-semibold">
                   A passionate developer who loves to create
                </h3>
                <p className='text-muted-foreground leading-relaxed'>
                    I&apos;m a full-stack developer with 5 years of experience building web applications.
                    My journey started wit curiosity about hoe websites work, and how it has evolved into a passion for creating seamless, user-focused digital experiences.
                </p>
                <p className='text-muted-foreground leading-relaxed'>
                    Beyond coding, I&apos;m dedicated to sharing knowledge. I&apos;ve taught over 1000 students through online courses and mentorship programs. I believe in continuous learning and and staying updatedwith latest technologies.
                </p>
                {/* highlights  */}
                <div className="grid grid-cols-1 sm:grid-cols-2 pt-4 gap-4">
                    {
                        highlights.map((item)=>(
                            <div key={item.text} className="flex items-center text-sm gap-3">
                                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center ">
                                   <item.icon className='w-4 h-4 text-blue-500' />
                                </div>
                                <span className="text-muted-foreground">{item.text}</span>
                            </div>
                        ))
                    }
                </div>
            </div>

        </div>

        {/* stats */}
        <div className="mt-16 w-[80%] mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {
                    stats.map((stat)=>(
                        <div data-aos="zoom-in" data-aos-delay="300" data-aos-anchor-placement="top-center" key={stat.label} className="bg-white dark:bg-gray-800 shadow raounded-xl p-6 text-center">
                            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-muted-foreground">{stat.label}</div>
                        </div>
                    ))
                }
            </div>
        </div>
      
    </div>
  )
}

export default About
