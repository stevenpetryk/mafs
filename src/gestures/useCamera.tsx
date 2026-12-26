import * as React from "react"
import { clamp } from "../math"
import { vec } from "../vec"
import type { MafsProps } from "../view/Mafs"

export function useCamera({
  minZoom,
  maxZoom,
  panLimits,
}: {
  minZoom: number
  maxZoom: number
  panLimits?: Exclude<MafsProps["pan"], boolean>
}) {
  const [matrix, setMatrix] = React.useState<vec.Matrix>(vec.identity)
  const initialMatrix = React.useRef<vec.Matrix>(vec.identity)

  return {
    matrix: matrix,
    setBase() {
      initialMatrix.current = matrix
    },
    move({ zoom, pan }: { zoom?: { at: vec.Vector2; scale?: number }; pan?: vec.Vector2 }) {
      const scale = 1 / (zoom?.scale ?? 1)
      const zoomAt = zoom?.at ?? [0, 0]

      const currentScale = initialMatrix.current[0]
      const minScale = 1 / maxZoom / currentScale
      const maxScale = 1 / minZoom / currentScale

      /**
       * Represents the amount of scaling to apply such that we never exceed the
       * minimum or maximum zoom level.
       */
      const clampedScale = clamp(scale, minScale, maxScale)

      const newCamera = vec
        .matrixBuilder(initialMatrix.current)
        .translate(...vec.scale(zoomAt, -1))
        .scale(clampedScale, clampedScale)
        .translate(...vec.scale(zoomAt, 1))
        .translate(...(pan ?? [0, 0]))
        .get()

      // Zooming around an off-center point can also translate the camera.
      if (panLimits?.x) newCamera[2] = clamp(newCamera[2], ...panLimits.x)
      if (panLimits?.y) newCamera[5] = clamp(newCamera[5], ...panLimits.y)

      setMatrix(newCamera)
    },
  }
}
