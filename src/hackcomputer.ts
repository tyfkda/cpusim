import {simcir} from 'simcirjs'
import './nandonly'
import { Device } from './device'
import {
  SplitWord,
  JoinByte,
  NotDevice,
  AndDevice,
  OrDevice,
  XorDevice,
  NorDevice,
  MuxDevice,
  DMuxDevice,
  Not8Device,
  And8Device,
  Or8Device,
  Not16Device,
  And16Device,
  Or16Device,
  Or8WayDevice,
  Or16WayDevice,
  Mux2Way8Device,
  Mux2Way16Device,
  Mux4Way8Device,
  Mux4Way16Device,
  HalfAdderDevice,
  FullAdderDevice,
  Add8Device,
  Add16Device,
  Inc16Device,
  CZero8Device,
  CZero16Device,
  CFlip8Device,
  CFlip16Device,
  CZeroFlip8Device,
  CZeroFlip16Device,
  AluDevice,
  RsffDevice,
  DffDevice,
  PC16Device,
} from './device'
import { Util } from './util'

const CPUDevice: Device = {
  name: 'CPU',
  width: 1024,
  height: 800,
  noToolbox: true,
  "devices":[
    {"type":"In","id":"dev0","x":64,"y":160,"label":"inst"},
    {"type":"Register","dataWidth":16,"label":"A:Register16","id":"dev1","x":368,"y":280},
    {"type":"PC16","id":"dev2","x":552,"y":480,"label":"PC16"},
    {"type":"ALU","id":"dev3","x":656,"y":248,"label":"ALU"},
    {"type":"Out","id":"dev4","x":800,"y":256,"label":"w"},
    {"type":"Out","id":"dev5","x":800,"y":336,"label":"adr"},
    {"type":"Out","id":"dev6","x":800,"y":504,"label":"pc"},
    {"type":"In","id":"dev7","x":64,"y":488,"label":"reset"},
    {"type":"Register","dataWidth":16,"label":"D:Register16","id":"dev8","x":368,"y":120},
    {"type":"Mux2Way16","id":"dev9","x":248,"y":256,"label":"Mux2Way16"},
    {"type":"AND","id":"dev10","x":264,"y":16,"label":"AND"},
    {"type":"AND","id":"dev11","x":264,"y":48,"label":"AND"},
    {"type":"AND","id":"dev12","x":264,"y":80,"label":"AND"},
    {"type":"OR","id":"dev13","x":376,"y":32,"label":"OR"},
    {"type":"LED","dataWidth":16,"label":"D","id":"dev14","x":624,"y":16},
    {"type":"LED","dataWidth":16,"label":"A","id":"dev15","x":624,"y":72},
    {"type":"LED","dataWidth":16,"label":"PC","id":"dev16","x":624,"y":128},
    {"type":"Out","id":"dev17","x":800,"y":184,"label":"out"},
    {"type":"In","id":"dev18","x":64,"y":696,"label":"CLK"},
    {"type":"Toggle","id":"dev19","x":16,"y":696,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","dataWidth":16,"label":"Inst","id":"dev20","x":40,"y":752,"state":{"on":false}},
    {"type":"Toggle","dataWidth":16,"label":"inM","id":"dev21","x":328,"y":752,"state":{"on":false}},
    {"type":"LED","dataWidth":16,"label":"outM","id":"dev22","x":624,"y":704},
    {"type":"LED","dataWidth":16,"label":"A/M","id":"dev23","x":624,"y":752},
    {"type":"Toggle","id":"dev24","x":16,"y":488,"label":"Toggle","state":{"on":false}},
    {"type":"NOT","id":"dev25","x":184,"y":280,"label":"NOT"},
    {"type":"OR","id":"dev26","x":424,"y":48,"label":"OR"},
    {"type":"BusIn","numOutputs":16,"label":"BusIn16","id":"dev27","x":128,"y":80},
    {"type":"NOR","id":"dev28","x":160,"y":16,"label":"NOR"},
    {"type":"AND","id":"dev29","x":272,"y":152,"label":"AND"},
    {"type":"AND","id":"dev30","x":448,"y":464,"label":"AND"},
    {"type":"DC","id":"dev31","x":464,"y":520,"label":"DC"},
    {"type":"In","id":"dev32","x":64,"y":344,"label":"inM"},
    {"type":"OR","id":"dev33","x":272,"y":368,"label":"OR"},
    {"type":"Mux2Way16","id":"dev34","x":504,"y":336,"label":"Mux2Way16"},
    {"type":"AND","id":"dev35","x":680,"y":192,"label":"AND"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev20.out0"},
    {"from":"dev1.in0","to":"dev9.out0"},
    {"from":"dev1.in1","to":"dev33.out0"},
    {"from":"dev1.in2","to":"dev18.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev2.in1","to":"dev7.out0"},
    {"from":"dev2.in2","to":"dev30.out0"},
    {"from":"dev2.in3","to":"dev31.out0"},
    {"from":"dev2.in4","to":"dev18.out0"},
    {"from":"dev3.in0","to":"dev8.out0"},
    {"from":"dev3.in1","to":"dev27.out11"},
    {"from":"dev3.in2","to":"dev27.out10"},
    {"from":"dev3.in3","to":"dev34.out0"},
    {"from":"dev3.in4","to":"dev27.out9"},
    {"from":"dev3.in5","to":"dev27.out8"},
    {"from":"dev3.in6","to":"dev27.out7"},
    {"from":"dev3.in7","to":"dev27.out6"},
    {"from":"dev4.in0","to":"dev35.out0"},
    {"from":"dev5.in0","to":"dev1.out0"},
    {"from":"dev6.in0","to":"dev2.out0"},
    {"from":"dev7.in0","to":"dev24.out0"},
    {"from":"dev8.in0","to":"dev3.out0"},
    {"from":"dev8.in1","to":"dev29.out0"},
    {"from":"dev8.in2","to":"dev18.out0"},
    {"from":"dev9.in0","to":"dev3.out0"},
    {"from":"dev9.in1","to":"dev0.out0"},
    {"from":"dev9.in2","to":"dev25.out0"},
    {"from":"dev10.in0","to":"dev27.out0"},
    {"from":"dev10.in1","to":"dev28.out0"},
    {"from":"dev11.in0","to":"dev27.out1"},
    {"from":"dev11.in1","to":"dev3.out1"},
    {"from":"dev12.in0","to":"dev27.out2"},
    {"from":"dev12.in1","to":"dev3.out2"},
    {"from":"dev13.in0","to":"dev10.out0"},
    {"from":"dev13.in1","to":"dev11.out0"},
    {"from":"dev14.in0","to":"dev8.out0"},
    {"from":"dev15.in0","to":"dev1.out0"},
    {"from":"dev16.in0","to":"dev6.out0"},
    {"from":"dev17.in0","to":"dev3.out0"},
    {"from":"dev18.in0","to":"dev19.out0"},
    {"from":"dev22.in0","to":"dev17.out0"},
    {"from":"dev23.in0","to":"dev1.out0"},
    {"from":"dev25.in0","to":"dev27.out15"},
    {"from":"dev26.in0","to":"dev13.out0"},
    {"from":"dev26.in1","to":"dev12.out0"},
    {"from":"dev27.in0","to":"dev0.out0"},
    {"from":"dev28.in0","to":"dev3.out1"},
    {"from":"dev28.in1","to":"dev3.out2"},
    {"from":"dev29.in0","to":"dev27.out4"},
    {"from":"dev29.in1","to":"dev27.out15"},
    {"from":"dev30.in0","to":"dev26.out0"},
    {"from":"dev30.in1","to":"dev27.out15"},
    {"from":"dev32.in0","to":"dev21.out0"},
    {"from":"dev33.in0","to":"dev27.out5"},
    {"from":"dev33.in1","to":"dev25.out0"},
    {"from":"dev34.in0","to":"dev1.out0"},
    {"from":"dev34.in1","to":"dev32.out0"},
    {"from":"dev34.in2","to":"dev27.out12"},
    {"from":"dev35.in0","to":"dev27.out3"},
    {"from":"dev35.in1","to":"dev27.out15"}
  ]
}

const kDevices: Array<Device> = [
  SplitWord,
  JoinByte,

  NotDevice,
  AndDevice,
  OrDevice,
  XorDevice,
  NorDevice,
  MuxDevice,
  DMuxDevice,
  Not8Device,
  And8Device,
  Or8Device,
  Not16Device,
  And16Device,
  Or16Device,
  Or8WayDevice,
  Or16WayDevice,
  Mux2Way8Device,
  Mux2Way16Device,
  Mux4Way8Device,
  Mux4Way16Device,
  HalfAdderDevice,
  FullAdderDevice,
  Add8Device,
  Add16Device,
  Inc16Device,
  CZero8Device,
  CZero16Device,
  CFlip8Device,
  CFlip16Device,
  CZeroFlip8Device,
  CZeroFlip16Device,
  AluDevice,
  RsffDevice,
  DffDevice,

  // AluTestCircuit,
  // RamTestDevice,

  PC16Device,
  CPUDevice,
]

const romContents = new Int16Array(32 * 1024)
const ramContents = new Int16Array(32 * 1024)

const ComputerDevice: Device = {
  name: 'Computer',
  width: 1200,
  height: 900,
  "devices":[
    {"type":"RAM","sizeBits":15,"dataWidth":16,"label":"RAM","id":"dev0","x":320,"y":48,contents:ramContents},
    {"type":"ROM","sizeBits":15,"dataWidth":16,"label":"PROG","id":"dev1","x":96,"y":16,contents:romContents},
    {"type":"In","id":"dev2","x":96,"y":80,"label":"reset"},
    {"type":"In","id":"dev3","x":96,"y":144,"label":"CLK"},
    {"type":"PushOn","id":"dev4","x":40,"y":80,"label":"PushOn"},
    {"type":"PushOn","id":"dev5","x":40,"y":144,"label":"PushOn"},
    {"type":"CPU","id":"dev6","x":208,"y":32,"label":"CPU"},
    {"type":"OSC","id":"dev7","x":48,"y":192,"label":"OSC"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev6.out0"},
    {"from":"dev0.in1","to":"dev6.out2"},
    {"from":"dev0.in2","to":"dev6.out1"},
    {"from":"dev0.in3","to":"dev3.out0"},
    {"from":"dev1.in0","to":"dev6.out3"},
    {"from":"dev2.in0","to":"dev4.out0"},
    {"from":"dev3.in0","to":"dev5.out0"},
    {"from":"dev6.in0","to":"dev1.out0"},
    {"from":"dev6.in1","to":"dev0.out0"},
    {"from":"dev6.in2","to":"dev2.out0"},
    {"from":"dev6.in3","to":"dev3.out0"}
  ]
}

function appendChildElement(parent: HTMLElement, elementType: string,
                            ctor?: (elem: HTMLElement) => void): HTMLElement {
  const elem = document.createElement(elementType)
  if (ctor != null)
    ctor(elem)
  parent.appendChild(elem)
  return elem
}

const kCompTable = new Map<number, string>([
  [0x2a, '0'],
  [0x3f, '1'],
  [0x3a, '-1'],
  [0x0c, 'D'],
  [0x30, 'A'],
  [0x0d, '!D'],
  [0x31, '!A'],
  [0x0f, '-D'],
  [0x33, '-A'],
  [0x1f, 'D+1'],
  [0x37, 'A+1'],
  [0x0e, 'D-1'],
  [0x32, 'A-1'],
  [0x02, 'D+A'],
  [0x13, 'D-A'],
  [0x08, 'A-D'],
  [0x00, 'D&A'],
  [0x15, 'D|A'],
])

const kJumpTable = [
  '***',
  'JGT',
  'JEQ',
  'JGE',
  'JLT',
  'JNE',
  'JLE',
  'JMP',
]

function disassemble(rom: Int16Array, pc: number): string {
  const bin = rom[pc]
  let s: Array<string> = [
    `${(bin & 0xffff).toString(16).padStart(4, '0')} | `,
  ]
  if ((bin & 0x8000) === 0) {
    s.push(`@${bin.toString(16)}`)
  } else {
    const dest = (bin >> 3) & 7
    if (dest !== 0) {
      if ((dest & 4) !== 0)
        s.push('A')
      if ((dest & 2) !== 0)
        s.push('D')
      if ((dest & 1) !== 0)
        s.push('M')
      s.push('=')
    }

    const comp = (bin >> 6) & 0x3f
    let compStr: string|undefined = kCompTable.get(comp)
    if ((bin & 0x1000) !== 0)
      compStr = compStr?.replace('A', 'M')
    if (compStr)
      s.push(compStr)

    const jump = bin & 7
    if (jump !== 0) {
      s.push(';')
      s.push(kJumpTable[jump])
    }
  }
  return s.join('')
}

function makeFlash(elem: HTMLElement) {
  const flashClassName = 'flash-element'
  elem.classList.remove(flashClassName)
  setTimeout(() => elem.classList.add(flashClassName), 0)
}

class DisasmWnd {
  private lastpc?: number
  private divs = new Array<HTMLElement>()

  constructor(base: HTMLElement, title: HTMLElement, private parent: HTMLElement) {
    Util.makeDraggable(base, title)
  }

  public disassemble(romContents: Int16Array, length: number) {
    this.parent.replaceChildren()
    const divs = new Array<HTMLElement>()
    for (let i = 0; i < length; ++i) {
      const inst = disassemble(romContents, i)
      const div = appendChildElement(this.parent, 'div', div => {
        div.classList.add('inst')
        div.innerText = `${i.toString(16).padStart(4)}: ${inst}`
      })
      divs.push(div)
    }
    this.divs = divs
    this.lastpc = undefined
  }

  public setPc(pc: number) {
    if (pc >= this.divs.length || pc === this.lastpc)
      return
    if (this.lastpc != null)
      this.divs[this.lastpc].classList.remove('current')
    const elem = this.divs[pc]
    elem.classList.add('current')
    elem.scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'nearest'})
    this.lastpc = pc
  }
}

enum RegKind { A, D };

class RegisterWnd {
  private divs: Array<HTMLElement>

  constructor(base: HTMLElement, title: HTMLElement, parent: HTMLElement) {
    Util.makeDraggable(base, title)

    this.divs = new Array<HTMLElement>(2)
    this.divs[RegKind.A as number] = appendChildElement(parent, 'div', div => {
      div.innerText = 'A:'
    })
    this.divs[RegKind.D as number] = appendChildElement(parent, 'div', div => {
      div.innerText = 'D:'
    })
  }

  public setValue(kind: RegKind, val: number) {
    let div = this.divs[kind as number]
    div.innerText = `${RegKind[kind]}: ${val.toString(16).padStart(5)}`
  }
}

class RamWnd {
  private divs = new Array<HTMLElement>()

  constructor(base: HTMLElement, title: HTMLElement, private parent: HTMLElement, private memory: Int16Array) {
    Util.makeDraggable(base, title)
    this.clear()
  }

  public clear(): void {
    this.divs.length = 0
    this.parent.replaceChildren()
    this.reserve(16)
  }

  public write(adr: number) {
    this.reserve(adr + 1)

    const elem = this.divs[adr]
    const val = this.memory[adr]
    elem.innerText = `${adr.toString(16).padStart(4)}: ${val.toString(16).padStart(5)}`
    elem.scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'nearest'})

    makeFlash(elem)
  }

  private reserve(adr: number) {
    while (adr > this.divs.length) {
      const i = this.divs.length
      const div = appendChildElement(this.parent, 'div', div => {
        div.classList.add('inst')
        div.innerText = `${i.toString(16).padStart(4)}:  ----`
      })
      this.divs.push(div)
    }
  }
}

function createWindowElement(parent: HTMLElement, titleStr: string): any {
  let title: HTMLElement
  let content: HTMLElement
  const base = appendChildElement(parent, 'div', base => {
    base.classList.add('wnd')
    base.classList.add('wnd-frame')
    title = appendChildElement(base, 'div', title => {
      title.classList.add('wnd-title')
      title.innerText = titleStr
    })
    content = appendChildElement(base, 'div', content => {
      content.classList.add('wnd-content')
    })
  })
  return {base, title: title!, content: content!}
}

// Sum 1 to 100.
const kDefaultProgram = `
0000000000010000
1110111111001000
0000000000010001
1110101010001000
0000000000010000
1111110000010000
0000000001100100
1110010011010000
0000000000010010
1110001100000001
0000000000010000
1111110000010000
0000000000010001
1111000010001000
0000000000010000
1111110111001000
0000000000000100
1110101010000111
0000000000010010
1110101010000111
`

function loadHackFile(binText: string, romContents: Int16Array): number|null {
  try {
    const parsed = binText
      .split('\n')
      .filter(line => line !== '')
      .map(line => {
        if (!line.match(/^[01]{16}$/))
          throw new Error()
        return parseInt(line, 2)
      })
    romContents.fill(0)
    let i
    for (i = 0; i < parsed.length; ++i)
      romContents[i] = parsed[i]
    return i
  } catch (e) {
    return null
  }
}

const $s = simcir
const $ = $s.$

const isHot = function(v?: number) { return v != null }
const intValue = function(v?: number) { return isHot(v)? 1 : 0 }

function isInsideIframe(): boolean {
  return window.parent !== window
}

function onload() {
  let toolbox = [
    {"type":"NAND"},
    {"type":"In"},
    {"type":"Out"},
    {"type":"DC"},
    {"type":"LED"},
    {"type":"Toggle"},
    {"type":"OSC"},
    {"type":"BusIn"},
    {"type":"BusOut"},
  ]

  for (let i = 0; i < kDevices.length; ++i) {
    const device = kDevices[i]

    let nextToolbox = toolbox
    device.toolbox = toolbox
    if (device.name != null) {
      const name = device.name
      if (!device.noRegister)
        $s.registerDevice(name, device)
      if (!device.noToolbox)
        nextToolbox = [{type: name}].concat(toolbox)
    }

    const width = device.width ?? 600
    const height = device.height ?? 150
    if (device.width == null)
      device.width = width
    if (device.height == null)
      device.height = height

    toolbox = nextToolbox
  }

  const mainElem = document.getElementById('main')
  if (mainElem) {
    let circuit
    appendChildElement(mainElem, 'section', section => {
      appendChildElement(section, 'div', div => {
        div.classList.add('simcir')
        Util.setStyles(div, {
          width: '100%',
          height: '100%',
        })

        // iframeで埋め込まれてない場合はツールボックスを表示させる
        ComputerDevice.showToolbox = !isInsideIframe()

        circuit = $s.setupSimcir($(div), ComputerDevice)
      })
    })

    const extractValue = (vals?: Int16Array) => {
      let value = 0
      if (vals != null) {
        for (let i = 0; i < vals.length; ++i)
          value += intValue(vals[i]) << i
      }
      return value
    }
    const extractValueSigned16 = (vals?: Int16Array) => {
      const x = extractValue(vals)
      return x <= 32767 ? x : x - 65536
    }

    const ws = circuit!.find('.simcir-workspace')
    const cpu = $s.controller(ws).findByLabel('CPU')
    const ram = $s.controller(ws).findByLabel('RAM')
    if (cpu != null && ram != null) {
      function makeReset() {
        const reset = $s.controller(ws).findByLabel('reset')
        const outputs = $s.controller(reset).getOutputs()
        if (outputs.length > 0) {
          const out = outputs[0]
          out.setValue(1)
          setTimeout(() => out.setValue(null), 500)
        }
      }

      const leftPos = isInsideIframe() ? 0 : 120

      // Disassemble.
      const disasmWnd = (() => {
        const {base, title, content} = createWindowElement(mainElem, 'ASM')
        base.classList.add('disasm-wnd')
        base.classList.add('fixed-font')
        Util.setStyles(base, {
          left: `${leftPos + 310}px`,
          top: '260px',
        })
        Util.setStyles(content, {
          padding: '8px',
          overflowY: 'scroll',
        })

        if (window.File){
          appendChildElement(base, 'button', div => {
            div.classList.add('btn')
            Util.setStyles(div, {
              position: 'absolute',
              top: '0',
              right: '0',
              padding: '2px 8px',
            })
            div.innerText = 'Load .hack'
            div.addEventListener('click', async (_event) => {
              const fileList = await Util.openFile('.hack', 'text/plain')
              if (fileList) {
                const text = await Util.loadTextFile(fileList[0])
                progLen = loadHackFile(text, romContents)
                if (progLen == null)
                  return
                disasmWnd.disassemble(romContents, progLen)
                ramWnd.clear()
                makeReset()
              }
            })
          })
        }

        return new DisasmWnd(base, title, content!)
      })()

      const cpuCtrl = $s.controller(cpu)
      const pcout = cpuCtrl.findByLabel('pc')
      if (pcout != null) {
        const ctrl = $s.controller(pcout)
        const input = ctrl.getInputs()[0]
        ctrl.$ui.on('inputValueChange', function() {
          const pc = extractValue(input.getValue())
          disasmWnd.setPc(pc)
        })
      }

      // Registers.
      const registerWnd = (() => {
        const {base, title, content} = createWindowElement(mainElem, 'REG')
        base.classList.add('register-wnd')
        base.classList.add('fixed-font')
        Util.setStyles(base, {
          left: `${leftPos + 580}px`,
          top: '170px',
        })
        Util.setStyles(content, {
          padding: '8px',
        })

        return new RegisterWnd(base, title, content!)
      })()

      const areg = cpuCtrl.findByLabel('A:Register16')
      if (areg != null) {
        const ctrl = $s.controller(areg)
        const output = ctrl.getOutputs()[0]
        ctrl.$ui.on('inputValueChange', function() {
          const val = extractValueSigned16(output.getValue())
          registerWnd.setValue(RegKind.A, val)
        })
      }

      const dreg = cpuCtrl.findByLabel('D:Register16')
      if (dreg != null) {
        const ctrl = $s.controller(dreg)
        const output = ctrl.getOutputs()[0]
        ctrl.$ui.on('inputValueChange', function() {
          const val = extractValueSigned16(output.getValue())
          registerWnd.setValue(RegKind.D, val)
        })
      }

      // RAM.
      const ramWnd = (() => {
        const {base, title, content} = createWindowElement(mainElem, 'RAM')
        base.classList.add('memory-wnd')
        base.classList.add('fixed-font')
        Util.setStyles(base, {
          left: `${leftPos + 540}px`,
          top: '260px',
        })
        Util.setStyles(content, {
          padding: '8px',
          overflowY: 'scroll',
        })
        return new RamWnd(base, title, content!, ramContents)
      })()

      const ctrl = $s.controller(ram)
      const inputs = ctrl.getInputs()
      const inAdr = inputs[1]
      const inLoad = inputs[2]
      const inClk = inputs[3]
      let prevclk = true
      ctrl.$ui.on('inputValueChange', function() {
        const clk = isHot(inClk.getValue())
        if (prevclk != clk) {
          prevclk = clk
          if (clk && isHot(inLoad.getValue())) {
            const adr = extractValue(inAdr.getValue())
            ramWnd.write(adr)
          }
        }
      })

      // Load initial program.
      let progLen = loadHackFile(kDefaultProgram, romContents)
      disasmWnd.disassemble(romContents, progLen!)
    }
  }
}

window.addEventListener('load', onload)
