import { useRef } from 'react'
import rosette from '../../assets/rosette.jpg'
import { NebulaCanvas } from './NebulaCanvas'
import './nebula.css'

/** 星云用滤色叠加。外层请提供不透明的深色背景和 isolation: isolate。 */
export function HeroNebula({ className = '' }: { className?: string }) {
  const imageRef = useRef<HTMLImageElement>(null)

  return (
    <div aria-hidden="true" className={`rosette-nebula ${className}`}>
      <div className="rosette-cloud">
        <img ref={imageRef} src={rosette} alt="" width={756} height={538} />
        <NebulaCanvas imageRef={imageRef} />
      </div>
    </div>
  )
}
