import SectionHeading from '@/components/Helper/SectionHeading'
import React from 'react'
import { skillCategories } from '../../../data'
import SkillCard from './SkillCard'

const Skills = () => {
  return (
    <div className="py-16 bg-gray-100 dark:bg-gray-950">
       <SectionHeading 
         title_1='Technical'
         title_2="Skills"
         description="Technologies I&apos;ve been working on recently"
       />
       <div className="space-y-12 w-[80%] mx-auto">
           {
             skillCategories.map((category)=>(
                <div key={category.title}>
                  <h3 className="text-xl font-semibold flex mb-6 items-center gap-3">
                    <span className="w-3 h-3 bg-purple-600 rounded-full"></span>
                    {category.title}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {
                        category.skills.map((skill,index)=>(
                            <div data-aos="zoom-in" data-aos-delay={index*100} data-aos-anchor-placement="top-center" key={index}>
                              <SkillCard name={skill.name} icon={skill.icon} />
                            </div>
                        ))
                      }
                  </div>
                </div>
             ))
           }
       </div>
    </div>
  )
}

export default Skills
