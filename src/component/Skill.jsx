import '../App.css'




function Skill( { mySkill, level, color} ) {

  return(
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{mySkill}</span>
      <span>
        {level === "beginner" && "🎨"}
        {level === "intermediate" && "👍"}
        {level === "advanced" && "💪"}
        </span>
    </div>
    
  )
      
  }

export default Skill