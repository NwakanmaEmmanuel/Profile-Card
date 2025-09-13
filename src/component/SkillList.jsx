import '../App.css'
import Skill from './skill'

const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662EA"
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#EFD81D"
  },
  {
    skill: "Web Design",
    level: "advanced",
    color: "#C3DCAF"
  },
  {
    skill: "Git and GitHub",
    level: "intermediate",
    color: "#E84F33"
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB"
  },
  {
    skill: "Svelte",
    level: "beginner",
    color: "#FF3B00"
  }
];


function SkillList() {


  return (
      <div className="skill-list">  
            {skills.map((mySkill) =>(
              <Skill mySkill={mySkill.skill} color={mySkill.color} level={mySkill.level}  />
            ))
            }



            
{/* 
        <Skill skill="React" emoji="💪" color="blue" />
        <Skill skill="HTML+CSS" emoji="💪" color="orange" />
        <Skill skill="JavaScript" emoji="💪" color="yellow" />
        <Skill skill="Tailwind" emoji="🎨" color="orangered" /> */}
        </div>
  )
}

export default SkillList