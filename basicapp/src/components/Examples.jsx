import { useState } from 'react'
import { TabButton } from './TabButton.jsx'
import { Tab } from './Tab.jsx'
import { Section } from './Section.jsx'
import { responses } from '../data.js'



export const Examples = () => {
  const [choice, setChoice] = useState('components')

  const handleClick = (selectedBtn) => {
        setChoice(selectedBtn)
  }

  return (
    <Section  title='Examples' id='examples'>
        <Tab buttons= {
            <>
              <TabButton 
                isSelected={choice === 'components'} 
                onClick={() => handleClick('components')}
              >
                  Components
              </TabButton>

              <TabButton 
                isSelected={choice === 'jsx'} 
                onClick={() => handleClick('jsx')}
              >
                  JSX
              </TabButton>

              <TabButton
                isSelected={choice === 'props'} 
                onClick={() => handleClick('props')}
              >
                  Props
              </TabButton>
              
              <TabButton 
                isSelected={choice === 'state'} 
                onClick={() => handleClick('state')}
              >
                  State
              </TabButton>
            </>
          }
        >
            {!choice ? <p>Please select a topic:</p> :
              (
              <div id="tab-content">
                <h3>{responses[choice].title}</h3>
                <p>{responses[choice].description}</p>
                <pre>
                  <code>{responses[choice].code}</code>
                </pre>
              </div>
           )}
        </Tab>
    </Section>
  )

}   
