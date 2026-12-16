export interface ConnectionBranch {
  categoryId: string
  path: string
  pointX: number
  pointY: number
}

export interface TechnologyConnectionGeometry {
  width: number
  height: number
  mainPath: string
  branches: ConnectionBranch[]
}

interface TechnologyConnectionsProps {
  geometry: TechnologyConnectionGeometry
}

export function TechnologyConnections({ geometry }: TechnologyConnectionsProps) {
  if (geometry.width === 0 || geometry.height === 0) return null

  return (
    <svg
      className="technology-connections"
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path className="technology-line technology-line--main" d={geometry.mainPath} />
      {geometry.branches.map((branch) => (
        <g className="technology-branch" key={branch.categoryId} data-category={branch.categoryId}>
          <path
            className="technology-line technology-line--branch"
            d={branch.path}
            data-category={branch.categoryId}
          />
          <circle
            className="technology-connection-point"
            cx={branch.pointX}
            cy={branch.pointY}
            r="3"
            data-category={branch.categoryId}
          />
        </g>
      ))}
    </svg>
  )
}
