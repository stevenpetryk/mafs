import * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, it, expect } from "vitest"
import { useMovablePoint } from "./useMovablePoint"

describe("useMovablePoint", () => {
  it("constrains both the initial point and programmatic updates", () => {
    function Probe() {
      const { x, y, setPoint } = useMovablePoint([1, 2], { constrain: ([x]) => [x, 0] })
      expect(y).toBe(0)
      if (x === 1) setPoint([3, 4])
      return <span>{x}</span>
    }

    expect(renderToStaticMarkup(<Probe />)).toBe("<span>3</span>")
  })
})

