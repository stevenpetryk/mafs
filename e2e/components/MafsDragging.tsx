import { Mafs, Coordinates, Circle, useMovablePoint, Theme, Debug } from "../../src"
import { useCoordinateContext } from "../../src/context/CoordinateContext"

export function MafsDragging() {
  const point1 = useMovablePoint([0, 0], { color: Theme.blue })
  const point2 = useMovablePoint([0, 1], { color: Theme.red })
  const point3 = useMovablePoint([0, 2], { color: Theme.green })

  return (
    <Mafs>
      <Coordinates.Cartesian />

      <Circle center={point1.point} radius={0.5} />
      <Circle center={point2.point} radius={0.5} />
      <Circle center={point3.point} radius={0.5} />

      <Debug.ViewportInfo />

      {point1.element}
      {point2.element}
      {point3.element}
    </Mafs>
  )
}

function Center() {
  const { xMin, xMax, yMin, yMax } = useCoordinateContext()
  return <text data-testid="center">{[(xMin + xMax) / 2, (yMin + yMax) / 2].join(",")}</text>
}

export function BoundedPanning() {
  return (
    <Mafs width={400} height={400} pan={{ x: [-1, 2], y: [0, 0] }}>
      <Center />
    </Mafs>
  )
}
