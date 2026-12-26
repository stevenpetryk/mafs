import { expect, test } from "@playwright/experimental-ct-react"
import { BoundedPanning, MafsDragging } from "./components/MafsDragging"

test("Panning the <Mafs /> view", async ({ mount, page }) => {
  const component = await mount(<MafsDragging />)
  await page.waitForSelector(".MafsView")

  await component.focus()
  await page.keyboard.press("Alt+ArrowRight")
  await expect(page).toHaveScreenshot("after-option-arrow.png")
  await page.keyboard.press("ArrowRight")
  await expect(page).toHaveScreenshot("after-arrow.png")
  await page.keyboard.press("Shift+ArrowRight")
  await expect(page).toHaveScreenshot("after-shift-arrow.png")
})

test("Limits camera translation independently on each axis", async ({ mount, page }) => {
  const component = await mount(<BoundedPanning />)
  const center = component.getByTestId("center")
  await expect(center).toHaveText("0,0")
  await page.mouse.move(200, 200)
  await page.mouse.down()
  await page.mouse.move(390, 350, { steps: 5 })
  await page.mouse.up()
  await expect(center).toHaveText("-1,0")
  await page.mouse.down()
  await page.mouse.move(10, 10, { steps: 5 })
  await page.mouse.up()
  await expect(center).toHaveText("2,0")

  await component.focus()
  await page.keyboard.press("ArrowUp")
  await expect(center).toHaveText("2,0")
})
