import { coreObj } from '../data.js'
import { Concepts } from './Concepts.jsx'   


export const CoreConcepts = () => {
  return (
     <section id='core-concepts'>
        <h2>Core Concepts</h2>
        <ul>
            {coreObj.map((item) => 
                <Concepts key={item.title} {...item}/>
            )}  
        </ul>
    </section>
  )
}