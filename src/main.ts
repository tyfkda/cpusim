import {simcir} from 'simcirjs'
import { Device } from './device'
import {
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
  Mux2Way8Device,
  Mux4Way8Device,
  HalfAdderDevice,
  FullAdderDevice,
  Add8Device,
  Add16Device,
  Inc16Device,
  CZero8Device,
  CZero16Device,
  CFlip8Device,
  CFlip16Device,
  CZeroFlip16Device,
  AluDevice,
  RsffDevice,
  DffDevice,
} from './device'

const RamTestDevice: Device = {
  name: 'RamTest',
  width:1024,
  height:800,
  noToolbox: true,
  "devices":[
    {"type":"BusOut","id":"dev0","x":152,"y":112,"label":"BusOut"},
    {"type":"BusIn","id":"dev1","x":456,"y":176,"label":"BusIn"},
    {"type":"LED","id":"dev2","x":536,"y":88,"label":"LED"},
    {"type":"LED","id":"dev3","x":536,"y":120,"label":"LED"},
    {"type":"LED","id":"dev4","x":536,"y":152,"label":"LED"},
    {"type":"LED","id":"dev5","x":536,"y":184,"label":"LED"},
    {"type":"LED","id":"dev6","x":536,"y":216,"label":"LED"},
    {"type":"LED","id":"dev7","x":536,"y":248,"label":"LED"},
    {"type":"LED","id":"dev8","x":536,"y":280,"label":"LED"},
    {"type":"LED","id":"dev9","x":536,"y":312,"label":"LED"},
    {
      "type":"RAM","sizeBit":8,"id":"dev10","x":344,"y":176,"label":"RAM[256:8]",
      initializer: (ram: any) => { for (let i = 0; i < ram.length; ++i) ram[i] = i }
    },
    {"type":"Toggle","id":"dev11","x":96,"y":608,"label":"load","state":{"on":false}},
    {"type":"Toggle","id":"dev12","x":96,"y":656,"label":"CLK","state":{"on":false}},
    {"type":"Toggle","id":"dev13","x":88,"y":328,"label":"adr0","state":{"on":true}},
    {"type":"Toggle","id":"dev14","x":88,"y":360,"label":"adr1","state":{"on":true}},
    {"type":"Toggle","id":"dev15","x":88,"y":392,"label":"adr2","state":{"on":true}},
    {"type":"Toggle","id":"dev16","x":88,"y":424,"label":"adr3","state":{"on":true}},
    {"type":"Toggle","id":"dev17","x":88,"y":456,"label":"adr4","state":{"on":false}},
    {"type":"Toggle","id":"dev18","x":88,"y":488,"label":"adr5","state":{"on":false}},
    {"type":"Toggle","id":"dev19","x":72,"y":40,"label":"d0","state":{"on":false}},
    {"type":"Toggle","id":"dev20","x":72,"y":72,"label":"d1","state":{"on":false}},
    {"type":"Toggle","id":"dev21","x":72,"y":104,"label":"d2","state":{"on":false}},
    {"type":"Toggle","id":"dev22","x":72,"y":136,"label":"d3","state":{"on":false}},
    {"type":"Toggle","id":"dev23","x":72,"y":168,"label":"d4","state":{"on":false}},
    {"type":"Toggle","id":"dev24","x":72,"y":200,"label":"d5","state":{"on":false}},
    {"type":"Toggle","id":"dev25","x":72,"y":232,"label":"d6","state":{"on":false}},
    {"type":"Toggle","id":"dev26","x":72,"y":264,"label":"d7","state":{"on":false}},
    {"type":"Toggle","id":"dev27","x":88,"y":520,"label":"adr6","state":{"on":false}},
    {"type":"Toggle","id":"dev28","x":88,"y":552,"label":"adr7","state":{"on":false}}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev19.out0"},
    {"from":"dev0.in1","to":"dev20.out0"},
    {"from":"dev0.in2","to":"dev21.out0"},
    {"from":"dev0.in3","to":"dev22.out0"},
    {"from":"dev0.in4","to":"dev23.out0"},
    {"from":"dev0.in5","to":"dev24.out0"},
    {"from":"dev0.in6","to":"dev25.out0"},
    {"from":"dev0.in7","to":"dev26.out0"},
    {"from":"dev1.in0","to":"dev10.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev3.in0","to":"dev1.out1"},
    {"from":"dev4.in0","to":"dev1.out2"},
    {"from":"dev5.in0","to":"dev1.out3"},
    {"from":"dev6.in0","to":"dev1.out4"},
    {"from":"dev7.in0","to":"dev1.out5"},
    {"from":"dev8.in0","to":"dev1.out6"},
    {"from":"dev9.in0","to":"dev1.out7"},
    {"from":"dev10.in0","to":"dev0.out0"},
    {"from":"dev10.in1","to":"dev13.out0"},
    {"from":"dev10.in2","to":"dev14.out0"},
    {"from":"dev10.in3","to":"dev15.out0"},
    {"from":"dev10.in4","to":"dev16.out0"},
    {"from":"dev10.in5","to":"dev17.out0"},
    {"from":"dev10.in6","to":"dev18.out0"},
    {"from":"dev10.in7","to":"dev27.out0"},
    {"from":"dev10.in8","to":"dev28.out0"},
    {"from":"dev10.in9","to":"dev11.out0"},
    {"from":"dev10.in10","to":"dev12.out0"}
  ]
}

const kDevices: Array<Device> = [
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
  Mux2Way8Device,
  Mux4Way8Device,
  HalfAdderDevice,
  FullAdderDevice,
  Add8Device,
  Add16Device,
  Inc16Device,
  CZero8Device,
  CZero16Device,
  CFlip8Device,
  CFlip16Device,
  CZeroFlip16Device,
  AluDevice,
  RsffDevice,
  DffDevice,
  RamTestDevice,

  // Edit.
  {
    name: 'Edit',
    width:1024,
    height:800,
    "devices":[],
    "connectors":[],
  },
]

function appendChildElement(parent: HTMLElement, elementType: string,
                            ctor?: (elem: HTMLElement) => void): HTMLElement {
  const elem = document.createElement(elementType)
  if (ctor != null)
    ctor(elem)
  parent.appendChild(elem)
  return elem
}

function onload() {
  const mainElem = document.getElementById('main')
  if (!mainElem)
    return

  let toolbox: Array<any> = [
    {"type":"RAM", "sizeBit": 8, "label": "RAM[256:8]"},
    {"type":"Register", "dataWidth": 8, "label": "Register(8)"},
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

  let j = 0
  const recur = (i: number) => {
    if (i >= kDevices.length)
      return

    const device = kDevices[i]
    let nextToolbox = toolbox
    device.toolbox = toolbox
    if (device.name != null) {
      const name = device.name
      if (!device.noRegister)
        simcir.registerDevice(name, device)
      if (!device.noToolbox)
        nextToolbox = [{type: name}].concat(toolbox)
    }

    const width = device.width ?? 600
    const height = device.height ?? 150
    if (device.width == null)
      device.width = width
    if (device.height == null)
      device.height = height

    if (!device.noRender) {
      appendChildElement(mainElem, 'section', section => {
        appendChildElement(section, 'h3', title => title.innerText = device.name)
        appendChildElement(section, 'div', div => {
          div.classList.add('simcir')
          div.style.width = '100%'
          div.style.height = `${height}px`
          simcir.setupSimcir([div], device)
        })
      })
      ++j
    }

    toolbox = nextToolbox
    setTimeout(() => recur(i + 1), 100)
  }
  recur(0)
}

window.addEventListener('load', onload)
