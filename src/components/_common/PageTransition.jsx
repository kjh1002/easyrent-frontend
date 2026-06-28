import { useEffect, useState } from 'react'
import '../../styles/_common/pageTransition.css'

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

function PageTransition({ children }) {
  const [displayChildren, setDisplayChildren] = useState(children)
  const [transitionState, setTransitionState] = useState('enter')

  useEffect(() => {
    if (children !== displayChildren) {
      setTransitionState('exit')

      const timeout = setTimeout(() => {
        window.scrollTo(0, 0)
        setDisplayChildren(children)
        setTransitionState('enter')
      }, 200)

      return () => clearTimeout(timeout)
    }
  }, [children, displayChildren])

  return (
    <div className={`pageTransition pageTransition-${transitionState}`}>
      {displayChildren}
    </div>
  )
}

export default PageTransition
