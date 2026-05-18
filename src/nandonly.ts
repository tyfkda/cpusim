/* tslint:disable */
//
// SimcirJS - basicset
//
// Copyright (c) 2014 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//

// includes following device types:
//  DC
//  LED
//  PushOff
//  PushOn
//  Toggle
//  BUF
//  NOT
//  AND
//  NAND
//  OR
//  NOR
//  EOR
//  ENOR
//  OSC
//  7seg
//  16seg
//  4bit7seg
//  RotaryEncoder
//  BusIn
//  BusOut

import {simcir, Graphic} from 'simcirjs'

const $s = simcir

const $ = $s.$

// unit size
const unit = $s.unit

// red/black
const defaultLEDColor = '#ff0000'
const defaultLEDBgColor = '#000000'

const multiplyColor = function() {
  const HEX = '0123456789abcdef'
  const toIColor = function(sColor: string) {
    if (!sColor) {
      return 0
    }
    sColor = sColor.toLowerCase()
    if (sColor.match(/^#[0-9a-f]{3}$/i) ) {
      let iColor = 0
      for (let i = 0; i < 6; i += 1) {
        iColor = (iColor << 4) | HEX.indexOf(sColor.charAt( (i >> 1) + 1) )
      }
      return iColor
    } else if (sColor.match(/^#[0-9a-f]{6}$/i) ) {
      let iColor = 0
      for (let i = 0; i < 6; i += 1) {
        iColor = (iColor << 4) | HEX.indexOf(sColor.charAt(i + 1) )
      }
      return iColor
    }
    return 0
  }
  const toSColor = function(iColor: number) {
    let sColor = '#'
    for (let i = 0; i < 6; i += 1) {
      sColor += HEX.charAt( (iColor >>> (5 - i) * 4) & 0x0f)
    }
    return sColor
  }
  const toRGB = function(iColor: number) {
    return {
      r: (iColor >>> 16) & 0xff,
      g: (iColor >>> 8) & 0xff,
      b: iColor & 0xff}
  }
  const multiplyColor = function(iColor1: number, iColor2: number, ratio: number) {
    const c1 = toRGB(iColor1)
    const c2 = toRGB(iColor2)
    const mc = function(v1: number, v2: number, ratio: number) {
      return ~~Math.max(0, Math.min( (v1 - v2) * ratio + v2, 255) )
    }
    return (mc(c1.r, c2.r, ratio) << 16) |
      (mc(c1.g, c2.g, ratio) << 8) | mc(c1.b, c2.b, ratio)
  }
  return function(color1: string, color2: string, ratio: number) {
    return toSColor(multiplyColor(
      toIColor(color1), toIColor(color2), ratio) )
  }
}()

// symbol draw functions
//const drawBUF = function(g: Graphic, x: number, y: number, width: number, height: number) {
//  g.moveTo(x, y)
//  g.lineTo(x + width, y + height / 2)
//  g.lineTo(x, y + height)
//  g.lineTo(x, y)
//  g.closePath(true)
//}
const drawAND = function(g: Graphic, x: number, y: number, width: number, height: number) {
  g.moveTo(x, y)
  g.curveTo(x + width, y, x + width, y + height / 2)
  g.curveTo(x + width, y + height, x, y + height)
  g.lineTo(x, y)
  g.closePath(true)
}
//const drawOR = function(g: Graphic, x: number, y: number, width: number, height: number) {
//  const depth = width * 0.2
//  g.moveTo(x, y)
//  g.curveTo(x + width - depth, y, x + width, y + height / 2)
//  g.curveTo(x + width - depth, y + height, x, y + height)
//  g.curveTo(x + depth, y + height, x + depth, y + height / 2)
//  g.curveTo(x + depth, y, x, y)
//  g.closePath(true)
//}
//const drawEOR = function(g: Graphic, x: number, y: number, width: number, height: number) {
//  drawOR(g, x + 3, y, width - 3, height)
//  const depth = (width - 3) * 0.2
//  g.moveTo(x, y + height)
//  g.curveTo(x + depth, y + height, x + depth, y + height / 2)
//  g.curveTo(x + depth, y, x, y)
//  g.closePath()
//}
//const drawNOT = function(g: Graphic, x: number, y: number, width: number, height: number) {
//  drawBUF(g, x - 1, y, width - 2, height)
//  g.drawCircle(x + width - 1, y + height / 2, 2)
//}
const drawNAND = function(g: Graphic, x: number, y: number, width: number, height: number) {
  drawAND(g, x - 1, y, width - 2, height)
  g.drawCircle(x + width - 1, y + height / 2, 2)
}
//const drawNOR = function(g: Graphic, x: number, y: number, width: number, height: number) {
//  drawOR(g, x - 1, y, width - 2, height)
//  g.drawCircle(x + width - 1, y + height / 2, 2)
//}
//const drawENOR = function(g: Graphic, x: number, y: number, width: number, height: number) {
//  drawEOR(g, x - 1, y, width - 2, height)
//  g.drawCircle(x + width - 1, y + height / 2, 2)
//}
// logical functions
const AND = function(a: number, b: number) { return a & b }
//const OR = function(a: number, b: number) { return a | b }
//const EOR = function(a: number, b: number) { return a ^ b }
//const BUF = function(a: number) { return (a == 1)? 1 : 0 }
const NOT = function(a: number) { return (a == 1)? 0 : 1 }

const onValue = 1
const offValue = null
const isHot = function(v?: number) { return v != null }
const intValue = function(v?: number) { return isHot(v)? 1 : 0 }

const createSwitchFactory = function(type: string) {
  return function(device: any) {
    const dataWidth = device.deviceDef.dataWidth ?? 1

    const unit = $s.unit
    const super_getSize = device.getSize
    device.getSize = function() {
      var size = super_getSize()
      return {width: unit * (dataWidth + 1), height: size.height}
    }

    const in1 = device.addInput()
    const out1 = device.addOutput()
    const ons = Array(dataWidth).fill(type == 'PushOff')

    if (type == 'Toggle') {
      if (Array.isArray(device.deviceDef?.state?.on)) {
        const states = device.deviceDef.state.on
        for (let i = 0; i < dataWidth; ++i) {
          ons[i] = !!states[i]
        }
      } else if (device.deviceDef.state) {
        ons.fill(device.deviceDef.state.on)
      }
    }
    device.getState = function() {
      const on = dataWidth === 1 || ons.every(x => x === ons[0]) ? ons[0] : ons
      return type == 'Toggle'? { on } : null
    }

    const getValueAt = (vals: Array<any>|undefined, i: number, on: boolean, inputAvailable: boolean) => {
      return on? (inputAvailable ? vals && vals[i] : 1) : null
    }
    const updateOutput = function() {
      const inputAvailable = in1.getOutput() != null
      if (dataWidth === 1) {
        out1.setValue(ons[0]? (inputAvailable ? in1.getValue() : 1) : null)
      } else {
        const vals = in1.getValue()
        const busValue = new Array(dataWidth)
        let hotCount = 0
        for (let i = 0; i < dataWidth; i += 1) {
          const value = getValueAt(vals, i, ons[i], inputAvailable)
          if (isHot(value) ) {
            hotCount += 1
          }
          busValue[i] = value
        }
        out1.setValue((hotCount > 0)? busValue : null)
      }
    }
    device.$ui.on('inputValueChange', updateOutput)
    updateOutput()

    const super_createUI = device.createUI
    device.createUI = function() {
      super_createUI()
      const size = device.getSize()
      const $buttons = new Array(dataWidth)
      const pressedClassName = 'simcir-basicset-switch-button-pressed'
      const x0 = unit / 2
      for (let i = 0; i < dataWidth; ++i) {
        const x = x0 + (dataWidth - i - 1) * unit
        const y = size.height / 4
        const $button = $s.createSVGElement('rect').
            attr({x, y,
                  width: unit, height: unit,
                  rx: 2, ry: 2})
        $button[0].dataset.index = i
        $button.addClass('simcir-basicset-switch-button')
        if (type == 'Toggle' && ons[i]) {
          $button.addClass(pressedClassName)
        }
        device.$ui.append($button)
        $buttons[i] = $button
      }

      const button_mouseDownHandler = function(this: any, event: Event) {
        const index = Number(this.dataset.index)

        event.preventDefault()
        event.stopPropagation()
        if (type == 'PushOn') {
          ons[index] = true
        } else if (type == 'PushOff') {
          ons[index] = false
        } else if (type == 'Toggle') {
          ons[index] = !ons[index]
        }
        $(this).addClass(pressedClassName)
        updateOutput()
        $(document).on('mouseup', button_mouseUpHandler.bind(this))
        $(document).on('touchend', button_mouseUpHandler.bind(this))
      }
      const button_mouseUpHandler = function(this: any, _event: Event) {
        const index = Number(this.dataset.index)
        let remove = true
        if (type == 'PushOn') {
          ons[index] = false
        } else if (type == 'PushOff') {
          ons[index] = true
        } else if (type == 'Toggle') {
          // keep state
          remove = !ons[index]
        }
        if (remove)
          $(this).removeClass(pressedClassName)
        updateOutput()
        $(document).off('mouseup', button_mouseUpHandler.bind(this))
        $(document).off('touchend', button_mouseUpHandler.bind(this))
      }
      device.$ui.on('deviceAdd', function() {
        for (let i = 0; i < dataWidth; ++i) {
          const $button = $buttons[i]
          $s.enableEvents($button, true)
          $button.on('mousedown', button_mouseDownHandler)
          $button.on('touchstart', button_mouseDownHandler)
        }
      })
      device.$ui.on('deviceRemove', function() {
        for (let i = 0; i < dataWidth; ++i) {
          const $button = $buttons[i]
          $s.enableEvents($button, false)
          $button.off('mousedown', button_mouseDownHandler)
          $button.off('touchstart', button_mouseDownHandler)
        }
      })
      device.$ui.addClass('simcir-basicset-switch')
    }
  }
}

const createLogicGateFactory = function(op: (arg1: any, arg2: any) => any, out: (arg1: any) => any, draw: (g: Graphic, x: number, y: number, width: number, height: number) => void) {
  return function(device: any) {
    const numInputs = (op == null)? 1 :
        Math.max(2, device.deviceDef.numInputs || 2)
    device.halfPitch = numInputs > 2
    for (let i = 0; i < numInputs; i += 1) {
      device.addInput()
    }
    device.addOutput()
    const inputs = device.getInputs()
    const outputs = device.getOutputs()
    device.$ui.on('inputValueChange', function() {
      let b = intValue(inputs[0].getValue() )
      if (op != null) {
        for (let i = 1; i < inputs.length; i += 1) {
          b = op(b, intValue(inputs[i].getValue() ) )
        }
      }
      b = out(b)
      outputs[0].setValue( (b == 1)? 1 : null)
    })
    const super_createUI = device.createUI
    device.createUI = function() {
      super_createUI()
      const size = device.getSize()
      const g = $s.graphics(device.$ui)
      g.attr['class'] = 'simcir-basicset-symbol'
      draw(g,
           (size.width - unit) / 2,
           (size.height - unit) / 2,
           unit, unit)
      if (op != null) {
        device.doc = {
          params: [
            {name: 'numInputs', type: 'number',
             defaultValue: 2,
             description: 'number of inputs.'}
          ],
          code: '{"type":"' + device.deviceDef.type + '","numInputs":2}'
        }
      }
    }
  }
}

// register direct current source
$s.registerDevice('DC', function(device: any) {
  device.addOutput()
  device.getOutputs()[0].setValue(onValue)  // Enable DC on default.
  const super_createUI = device.createUI
  device.createUI = function() {
    super_createUI()
    device.$ui.addClass('simcir-basicset-dc')
  }
  //device.$ui.on('deviceAdd', function() {
  //})
  device.$ui.on('deviceRemove', function() {
    device.getOutputs()[0].setValue(null)
  })
})

// register simple LED
$s.registerDevice('LED', function(device: any) {
  const dataWidth = device.deviceDef.dataWidth ?? 1

  const unit = $s.unit
  const super_getSize = device.getSize
  device.getSize = function() {
    var size = super_getSize()
    return {width: unit * (dataWidth + 1), height: size.height}
  }

  const in1 = device.addInput()
  const super_createUI = device.createUI
  device.createUI = function() {
    super_createUI()
    const hiColor = device.deviceDef.color || defaultLEDColor
    const bgColor = device.deviceDef.bgColor || defaultLEDBgColor
    const loColor = multiplyColor(hiColor, bgColor, 0.25)
    const bLoColor = multiplyColor(hiColor, bgColor, 0.2)
    const bHiColor = multiplyColor(hiColor, bgColor, 0.8)
    const size = device.getSize()
    const r = unit / 2
    const $ledbases = new Array(dataWidth)
    const $leds = new Array(dataWidth)
    const x0 = unit, cy = size.height / 2
    for (let i = 0; i < dataWidth; ++i) {
      const cx = x0 + unit * (dataWidth - i - 1)
      const $ledbase = $s.createSVGElement('circle').
          attr({cx, cy, r}).
          attr('stroke', 'none').
          attr('fill', bLoColor)
      device.$ui.append($ledbase)
      const $led = $s.createSVGElement('circle').
          attr({cx, cy, r: r * 0.8}).
          attr('stroke', 'none').
          attr('fill', loColor)
      device.$ui.append($led)
      $ledbases[i] = $ledbase
      $leds[i] = $led
    }
    const isHotAt = (vals: any, i: number) => {
      const val = Array.isArray(vals) ? vals[i] : vals
      return isHot(val)
    }
    device.$ui.on('inputValueChange', function() {
      const vals = in1.getValue()
      for (let i = 0; i < dataWidth; ++i) {
        const $ledbase = $ledbases[i]
        const $led = $leds[i]
        $ledbase.attr('fill', isHotAt(vals, i)? bHiColor : bLoColor)
        $led.attr('fill', isHotAt(vals, i)? hiColor : loColor)
      }
    })
    device.doc = {
      params: [
        {name: 'color', type: 'string',
         defaultValue: defaultLEDColor,
         description: 'color in hexadecimal.'},
        {name: 'bgColor', type: 'string',
         defaultValue: defaultLEDBgColor,
         description: 'background color in hexadecimal.'}
      ],
      code: '{"type":"' + device.deviceDef.type +
        '","color":"' + defaultLEDColor + '"}'
    }
  }
})

// register switches
$s.registerDevice('PushOff', createSwitchFactory('PushOff') )
$s.registerDevice('PushOn', createSwitchFactory('PushOn') )
$s.registerDevice('Toggle', createSwitchFactory('Toggle') )

// register logic gates
//$s.registerDevice('BUF', createLogicGateFactory(null, BUF, drawBUF) )
//$s.registerDevice('NOT', createLogicGateFactory(null, NOT, drawNOT) )
//$s.registerDevice('AND', createLogicGateFactory(AND, BUF, drawAND) )
$s.registerDevice('NAND', createLogicGateFactory(AND, NOT, drawNAND) )
//$s.registerDevice('OR', createLogicGateFactory(OR, BUF, drawOR) )
//$s.registerDevice('NOR', createLogicGateFactory(OR, NOT, drawNOR) )
//$s.registerDevice('XOR', createLogicGateFactory(EOR, BUF, drawEOR) )
//$s.registerDevice('XNOR', createLogicGateFactory(EOR, NOT, drawENOR) )
// deprecated. not displayed in the default toolbox.
//$s.registerDevice('EOR', createLogicGateFactory(EOR, BUF, drawEOR), true)
//$s.registerDevice('ENOR', createLogicGateFactory(EOR, NOT, drawENOR), true)

// register Oscillator
$s.registerDevice('OSC', function(device: any) {
  const freq = device.deviceDef.freq || 10
  const delay = ~~(500 / freq)
  const out1 = device.addOutput()
  let timerId: number|null = null
  let on = false
  device.$ui.on('deviceAdd', function() {
    timerId = window.setInterval(function() {
      out1.setValue(on? onValue : offValue)
      on = !on
    }, delay)
  })
  device.$ui.on('deviceRemove', function() {
    if (timerId != null) {
      window.clearInterval(timerId)
      timerId = null
    }
  })
  const super_createUI = device.createUI
  device.createUI = function() {
    super_createUI()
    device.$ui.addClass('simcir-basicset-osc')
    device.doc = {
      params: [
        {name: 'freq', type: 'number', defaultValue: '10',
         description: 'frequency of an oscillator.'}
      ],
      code: '{"type":"' + device.deviceDef.type + '","freq":10}'
    }
  }
})

$s.registerDevice('BusIn', function(device: any) {
  const numOutputs = Math.max(2, device.deviceDef.numOutputs || 8)
  device.halfPitch = true
  device.addInput('', 'x' + numOutputs)
  for (let i = 0; i < numOutputs; i += 1) {
    device.addOutput()
  }
  const extractValue = function(busValue: any, i: number) {
    return (busValue != null && typeof busValue == 'object' &&
            typeof busValue[i] != 'undefined')? busValue[i] : null
  }
  device.$ui.on('inputValueChange', function() {
    const busValue = device.getInputs()[0].getValue()
    for (let i = 0; i < numOutputs; i += 1) {
      device.getOutputs()[i].setValue(extractValue(busValue, i) )
    }
  })
  const super_createUI = device.createUI
  device.createUI = function() {
    super_createUI()
    device.doc = {
      params: [
        {name: 'numOutputs', type: 'number', defaultValue: 8,
         description: 'number of outputs.'}
      ],
      code: '{"type":"' + device.deviceDef.type + '","numOutputs":8}'
    }
  }
})

$s.registerDevice('BusOut', function(device: any) {
  const numInputs = Math.max(2, device.deviceDef.numInputs || 8)
  device.halfPitch = true
  for (let i = 0; i < numInputs; i += 1) {
    device.addInput()
  }
  device.addOutput('', 'x' + numInputs)
  device.$ui.on('inputValueChange', function() {
    const busValue = []
    let hotCount = 0
    for (let i = 0; i < numInputs; i += 1) {
      const value = device.getInputs()[i].getValue()
      if (isHot(value) ) {
        hotCount += 1
      }
      busValue.push(value)
    }
    device.getOutputs()[0].setValue(
      (hotCount > 0)? busValue : null)
  })
  const super_createUI = device.createUI
  device.createUI = function() {
    super_createUI()
    device.doc = {
      params: [
        {name: 'numInputs', type: 'number', defaultValue: 8,
         description: 'number of inputs.'}
      ],
      code: '{"type":"' + device.deviceDef.type + '","numInputs":8}'
    }
  }
})

$s.registerDevice('Register', function(device: any) {
  const dataWidth = device.deviceDef.dataWidth ?? 8

  device.addInput('In')
  device.addInput('load')
  device.addInput('CLK')
  device.addInput('force')
  device.addOutput()

  const unit = $s.unit
  const super_getSize = device.getSize
  device.getSize = function() {
    var size = super_getSize()
    return {width: unit * 4, height: size.height}
  }

  const InIdx = 0
  const LoadIdx = 1
  const ClkIdx = 2
  const ForceIdx = 3

  const extractValue = (vals?: Array<any>) => {
    let value = 0
    if (vals != null) {
      for (let i = 0; i < vals.length; ++i) {
        const v = isHot(vals[i]) ? 1 : 0
        value |= v << i
      }
    }
    return value
  }

  const inputs = device.getInputs()
  const outputs = device.getOutputs()
  let value = 0 | 0
  let prevclk = true
  const valueArray = Array(dataWidth).fill(null)
  device.$ui.on('inputValueChange', function() {
    const val = inputs[InIdx].getValue()
    const load = inputs[LoadIdx].getValue()
    const CLK = inputs[ClkIdx].getValue()
    const force = inputs[ForceIdx].getValue()
    if ((load && CLK && !prevclk) || force) {
      value = extractValue(val)
      outputs[0].setValue(val)
    } else {
      for (let i = 0; i < dataWidth; ++i)
        valueArray[i] = (value & (1 << i)) !== 0 ? 1 : null
      outputs[0].setValue(valueArray)
    }
    prevclk = CLK
  })
  const super_createUI = device.createUI
  device.createUI = function() {
    super_createUI()
    // const size = device.getSize()
    // const g = $s.graphics(device.$ui)
    // g.attr['class'] = 'simcir-basicset-symbol'
    // draw(g,
    //      (size.width - unit) / 2,
    //      (size.height - unit) / 2,
    //      unit, unit)
    // if (op != null) {
      device.doc = {
        params: [
          {name: 'numInputs', type: 'number',
            defaultValue: 2,
            description: 'number of inputs.'}
        ],
        code: `{"type":"${device.deviceDef.type}","numInputs":2}`
      }
    // }
  }
})

$s.registerDevice('RAM', function(device: any) {
  const dataWidth = device.deviceDef.dataWidth ?? 8
  const sizeBits = device.deviceDef.sizeBits ?? 8
  let ram: Array<number> | Int8Array | Int16Array | Int32Array
  if (device.deviceDef.contents != null) {
    ram = device.deviceDef.contents
  } else if (dataWidth <=  8) {
    ram = new  Int8Array(1 << sizeBits)
  } else if (dataWidth <= 16) {
    ram = new Int16Array(1 << sizeBits)
  } else if (dataWidth <= 32) {
    ram = new Int32Array(1 << sizeBits)
  } else {
    ram = Array(1 << sizeBits).fill(0)
  }
  delete device.deviceDef.contents  // シリアライズに含めたくないので削除

  device.addInput(`In:${dataWidth}`)
  device.addInput(`adr:${sizeBits}`)
  device.addInput('load')
  device.addInput('CLK')
  device.addOutput()

  const unit = $s.unit
  const super_getSize = device.getSize
  device.getSize = function() {
    var size = super_getSize()
    return {width: unit * 4, height: size.height}
  }

  const InIdx = 0
  const AdrIdx = 1
  const LoadIdx = 2
  const ClkIdx = 3

  if (device.deviceDef.initializer != null) {
    device.deviceDef.initializer(ram)
  }

  const getAddress = (inputs: any) => {
    const vals = inputs.getValue()
    let adr = 0
    if (vals) {
      for (let i = 0; i < sizeBits; ++i) {
        const v = intValue(vals[i])
        adr |= v << i
      }
    }
    return adr
  }
  const extractValue = (vals?: Array<any>) => {
    let value = 0
    if (vals != null) {
      for (let i = 0; i < vals.length; ++i) {
        const v = isHot(vals[i]) ? 1 : 0
        value |= v << i
      }
    }
    return value
  }

  const inputs = device.getInputs()
  const outputs = device.getOutputs()
  let prevclk = true
  device.$ui.on('inputValueChange', function() {
    const val = inputs[InIdx].getValue()
    const adr = getAddress(inputs[AdrIdx])
    const load = inputs[LoadIdx].getValue()
    const CLK = inputs[ClkIdx].getValue()
    if (CLK && !prevclk && load) {
      ram[adr] = extractValue(val)
      outputs[0].setValue(val)
    } else {
      const v = ram[adr]
      const outs = [...Array(dataWidth)].map((_, i) => (v & (1 << i)) !== 0 ? 1 : null)
      outputs[0].setValue(outs)
    }
    prevclk = CLK
  })
  const super_createUI = device.createUI
  device.createUI = function() {
    super_createUI()
    // const size = device.getSize()
    // const g = $s.graphics(device.$ui)
    // g.attr['class'] = 'simcir-basicset-symbol'
    // draw(g,
    //      (size.width - unit) / 2,
    //      (size.height - unit) / 2,
    //      unit, unit)
    // if (op != null) {
      device.doc = {
        params: [
          {name: 'numInputs', type: 'number',
            defaultValue: 2,
            description: 'number of inputs.'}
        ],
        code: `{"type":"${device.deviceDef.type}","numInputs":2}`
      }
    // }
  }
})

$s.registerDevice('ROM', function(device: any) {
  const dataWidth = device.deviceDef.dataWidth ?? 8
  const sizeBits = device.deviceDef.sizeBits ?? 8
  const contents = device.deviceDef.contents
  delete device.deviceDef.contents  // シリアライズに含めたくないので削除

  device.addInput(`adr:${sizeBits}`)
  device.addOutput()

  const unit = $s.unit
  const super_getSize = device.getSize
  device.getSize = function() {
    var size = super_getSize()
    return {width: unit * 4, height: size.height}
  }

  const AdrIdx = 0

  const getAddress = (inputs: any) => {
    const vals = inputs.getValue()
    let adr = 0
    if (vals) {
      for (let i = 0; i < sizeBits; ++i) {
        const v = intValue(vals[i])
        adr |= v << i
      }
    }
    return adr
  }

  const inputs = device.getInputs()
  const outputs = device.getOutputs()
  device.$ui.on('inputValueChange', function() {
    const adr = getAddress(inputs[AdrIdx])
    const v = contents[adr]
    const outs = [...Array(dataWidth)].map((_, i) => (v & (1 << i)) !== 0 ? 1 : null)
    outputs[0].setValue(outs)
  })
  const super_createUI = device.createUI
  device.createUI = function() {
    super_createUI()
    // const size = device.getSize()
    // const g = $s.graphics(device.$ui)
    // g.attr['class'] = 'simcir-basicset-symbol'
    // draw(g,
    //      (size.width - unit) / 2,
    //      (size.height - unit) / 2,
    //      unit, unit)
    // if (op != null) {
      device.doc = {
        params: [
          {name: 'numInputs', type: 'number',
            defaultValue: 2,
            description: 'number of inputs.'}
        ],
        code: `{"type":"${device.deviceDef.type}","numInputs":2}`
      }
    // }
  }
})
