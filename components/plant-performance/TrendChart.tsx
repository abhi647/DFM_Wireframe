interface TrendChartProps {
  data: number[]
  status?: 'good' | 'warning' | 'critical'
  height?: number
}

export function TrendChart({ data, status = 'good', height = 48 }: TrendChartProps) {
  if (!data || data.length === 0) return null

  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min

  // Create SVG path for line chart
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100
    const y = range === 0 ? 50 : ((max - value) / range) * 100
    return `${x},${y}`
  })

  const pathD = `M ${points.join(' L ')}`

  const getStrokeColor = () => {
    switch (status) {
      case 'critical':
        return 'stroke-red-500'
      case 'warning':
        return 'stroke-amber-500'
      default:
        return 'stroke-cyan-500'
    }
  }

  const getFillColor = () => {
    switch (status) {
      case 'critical':
        return 'fill-red-500/10'
      case 'warning':
        return 'fill-amber-500/10'
      default:
        return 'fill-cyan-500/10'
    }
  }

  // Create filled area path
  const areaPathD = `${pathD} L 100,100 L 0,100 Z`

  return (
    <div className="w-full" style={{ height: `${height}px` }}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        {/* Area fill */}
        <path
          d={areaPathD}
          className={getFillColor()}
          vectorEffect="non-scaling-stroke"
        />

        {/* Line */}
        <path
          d={pathD}
          className={`${getStrokeColor()} fill-none`}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />

        {/* Data point dots */}
        {points.map((point, index) => {
          const [x, y] = point.split(',')
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="2"
              className={getStrokeColor()}
              fill="currentColor"
            />
          )
        })}
      </svg>
    </div>
  )
}
