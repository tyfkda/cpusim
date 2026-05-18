declare module 'simcirjs' {
  type Graphic = any

  interface SimcirJS {
    $: any
    unit: number

    setupSimcir(elem: any, options: any)
    createSVGElement(tagName: string)
    enableEvents(elem: any, enable: boolean)
    graphics(elem: any): Graphic
    registerDevice(type: string, factory: any, deprecated?: boolean)
    controller($ui: any, controller?: any): any
  }

  declare const simcir: SimcirJS
}
