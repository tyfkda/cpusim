export class Util {
  public static clamp(x: number, min: number, max: number): number {
    if (max < min)
      return min
    return x < min ? min : x > max ? max : x
  }

  public static setStyles(elem: HTMLElement, styles: Record<string, unknown>): void {
    Object.assign(elem.style, styles)
  }

  public static loadTextFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = function(e) {
        const target = e.target as FileReader
        if (target.result)
        resolve(reader.result as string)
        else
          reject()
      }
      reader.onerror = function(_e) {
        reject(reader.error)
      }
      reader.readAsText(file, 'utf-8')
    })
  }

  public static async openFile(extension: string, mimeType: string): Promise<FileList | null> {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = `${extension}, ${mimeType}`
      input.onchange = async (_event) => {
        if (!input.value)
          return
        const fileList = input.files
        if (fileList) {
          resolve(fileList)
        } else {
          reject(null)
        }
      }
      input.oncancel = (_event) => reject(null)
      input.click()
    })
  }

  // Register mouse drag event listener.
  public static setMouseDragListener(mouseMove: any, mouseUp?: any, useCapture?: any): void {
    const unlisten = () => {
      document.removeEventListener('mousemove', mouseMove, useCapture)
      document.removeEventListener('mouseup', mouseUpDelegate, useCapture)
      document.removeEventListener('touchmove', mouseMove, useCapture)
      document.removeEventListener('touchend', mouseUpDelegate, useCapture)
    }

    const mouseUpDelegate = ($event: MouseEvent|TouchEvent) => {
      if (mouseUp)
        mouseUp($event)
      unlisten()
    }

    document.addEventListener('mousemove', mouseMove, useCapture)
    document.addEventListener('mouseup', mouseUpDelegate, useCapture)
    document.addEventListener('touchmove', mouseMove, useCapture)
    document.addEventListener('touchend', mouseUpDelegate, useCapture)
  }

  public static getMousePosIn(event: MouseEvent|TouchEvent, elem: HTMLElement): [number, number] {
    let pageX: number
    let pageY: number
    if ((event as TouchEvent).changedTouches != null) {
      const touch = (event as TouchEvent).changedTouches[0]
      pageX = touch.pageX
      pageY = touch.pageY
    } else {
      const me = event as MouseEvent
      pageX = me.pageX
      pageY = me.pageY
    }

    const rect = elem.getBoundingClientRect()
    const scrollLeft = document.body.scrollLeft
    const scrollTop = document.body.scrollTop
    return [pageX - rect.left - scrollLeft, pageY - rect.top - scrollTop]
  }

  public static makeDraggable(element: HTMLElement, grip: HTMLElement, getClientRect?: () => DOMRect): void {
    const onDown = (event: MouseEvent|TouchEvent) => {
      let isTouch = false
      switch(event.type) {
      case 'mousedown':
        if ((event as MouseEvent).button !== 0)
          return false
        break
      case 'touchstart':
        if ((event as TouchEvent).changedTouches.length <= 0 ||
            (event as TouchEvent).changedTouches[0].identifier !== 0)
          return false
        isTouch = true
        break
      default:
        return false
      }

      const rootRect = getClientRect != null ? getClientRect() : element.parentElement!.getBoundingClientRect()

      if (event.cancelable)
        event.preventDefault()
      const [mx, my] = Util.getMousePosIn(event, element)
      const dragOfsX = -mx
      const dragOfsY = -my

      const [width, height] = (() => {
        const rect = element.getBoundingClientRect()
        return [rect.width, rect.height]
      })()

      const pos = {x: mx, y: my}
      Util.setMouseDragListener(
        (event2: MouseEvent) => {
          if (isTouch)
            event2.preventDefault()

          const [x, y] = Util.getMousePosIn(event2, element.parentNode as HTMLElement)
          pos.x = Util.clamp(x + dragOfsX, 0, Math.floor(rootRect.width - width))
          pos.y = Util.clamp(y + dragOfsY, 0, Math.floor(rootRect.height - height))

          Util.setStyles(element, {
            left: `${Math.round(pos.x)}px`,
            top: `${Math.round(pos.y)}px`,
          })
        }, undefined, isTouch ? {passive: false} : undefined)
      return true
    }
    grip.addEventListener('mousedown', onDown)
    grip.addEventListener('touchstart', onDown, {passive: true})
    grip.classList.add('draggable')
  }
}
