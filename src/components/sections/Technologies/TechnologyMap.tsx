import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { technologyCategories } from '../../../data/technologies'
import { useTechnologyAnimations } from '../../../hooks/useTechnologyAnimations'
import type { TechnologyConnectionGeometry } from './TechnologyConnections'
import { TechnologyConnections } from './TechnologyConnections'
import { TechnologyGroup } from './TechnologyGroup'

interface TechnologyMapProps {
  animationScopeRef: RefObject<HTMLElement | null>
}

const emptyGeometry: TechnologyConnectionGeometry = {
  width: 0,
  height: 0,
  mainPath: '',
  branches: [],
}

function makeBranchPath(startX: number, endX: number, y: number) {
  const curve = Math.max(12, Math.abs(endX - startX) * 0.22)
  const direction = endX >= startX ? 1 : -1

  return `M ${startX} ${y} C ${startX + curve * direction} ${y}, ${endX - curve * direction} ${y}, ${endX} ${y}`
}

export function TechnologyMap({ animationScopeRef }: TechnologyMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const groupNodes = useRef<Record<string, HTMLElement | null>>({})
  const [geometry, setGeometry] = useState<TechnologyConnectionGeometry>(emptyGeometry)

  const geometryKey = `${geometry.width}:${geometry.height}:${geometry.mainPath}:${geometry.branches
    .map((branch) => branch.path)
    .join('|')}`
  useTechnologyAnimations(animationScopeRef, geometry.branches.length > 0, geometryKey)

  useLayoutEffect(() => {
    const map = mapRef.current
    if (!map) return

    const measure = () => {
      const mapRect = map.getBoundingClientRect()
      const width = map.clientWidth
      const height = map.clientHeight
      const groups = technologyCategories
        .map((category) => ({
          categoryId: category.id,
          rect: groupNodes.current[category.id]?.getBoundingClientRect(),
        }))
        .filter(
          (group): group is { categoryId: string; rect: DOMRect } => Boolean(group.rect),
        )

      if (!width || !height || groups.length === 0) return

      const isMobile = window.matchMedia('(max-width: 760px)').matches
      const centers = groups.map((group) => ({
        ...group,
        centerY: group.rect.top - mapRect.top + group.rect.height / 2,
      }))
      const first = centers[0]
      const last = centers[centers.length - 1]

      if (isMobile) {
        const lineX = 18
        const branches = centers.map(({ categoryId, rect, centerY }) => {
          const pointX = Math.max(lineX + 14, rect.left - mapRect.left - 12)
          return {
            categoryId,
            path: makeBranchPath(lineX, pointX, centerY),
            pointX,
            pointY: centerY,
          }
        })

        setGeometry({
          width,
          height,
          mainPath: `M ${lineX} ${Math.max(8, first.centerY - first.rect.height / 2 - 18)} L ${lineX} ${Math.min(height - 8, last.centerY + last.rect.height / 2 + 18)}`,
          branches,
        })
        return
      }

      const lineX = width / 2
      const branches = centers.map(({ categoryId, rect, centerY }) => {
        const isLeft = rect.left - mapRect.left + rect.width / 2 < lineX
        const pointX = isLeft
          ? rect.right - mapRect.left + 10
          : rect.left - mapRect.left - 10

        return {
          categoryId,
          path: makeBranchPath(lineX, pointX, centerY),
          pointX,
          pointY: centerY,
        }
      })

      setGeometry({
        width,
        height,
        mainPath: `M ${lineX} ${Math.max(8, first.centerY - first.rect.height / 2 - 22)} L ${lineX} ${Math.min(height - 8, last.centerY + last.rect.height / 2 + 22)}`,
        branches,
      })
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(map)
    window.addEventListener('resize', measure)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div className="technology-map" ref={mapRef}>
      <TechnologyConnections geometry={geometry} />
      <div className="technology-map-grid">
        {technologyCategories.map((category, index) => (
          <TechnologyGroup
            key={category.id}
            category={category}
            index={index}
            groupRef={(node) => {
              groupNodes.current[category.id] = node
            }}
          />
        ))}
      </div>
    </div>
  )
}
