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
  "devices":[
    {"type":"DC","id":"dev0","x":88,"y":216,"label":"DC"},
    {"type":"BusOut","id":"dev1","x":256,"y":152,"label":"BusOut"},
    {"type":"BusIn","id":"dev2","x":560,"y":216,"label":"BusIn"},
    {"type":"LED","id":"dev3","x":640,"y":128,"label":"LED"},
    {"type":"LED","id":"dev4","x":640,"y":160,"label":"LED"},
    {"type":"LED","id":"dev5","x":640,"y":192,"label":"LED"},
    {"type":"LED","id":"dev6","x":640,"y":224,"label":"LED"},
    {"type":"LED","id":"dev7","x":640,"y":256,"label":"LED"},
    {"type":"LED","id":"dev8","x":640,"y":288,"label":"LED"},
    {"type":"LED","id":"dev9","x":640,"y":320,"label":"LED"},
    {"type":"LED","id":"dev10","x":640,"y":352,"label":"LED"},
    {
      "type":"RAM","sizeBit":8,"id":"dev11","x":448,"y":216,"label":"RAM[256:8]",
      initializer: (ram: any) => { for (let i = 0; i < ram.length; ++i) ram[i] = i }
    },
    {"type":"Toggle","id":"dev12","x":200,"y":648,"label":"load","state":{"on":false}},
    {"type":"Toggle","id":"dev13","x":200,"y":696,"label":"CLK","state":{"on":false}},
    {"type":"Toggle","id":"dev14","x":192,"y":368,"label":"adr0","state":{"on":false}},
    {"type":"Toggle","id":"dev15","x":192,"y":400,"label":"adr1","state":{"on":false}},
    {"type":"Toggle","id":"dev16","x":192,"y":432,"label":"adr2","state":{"on":false}},
    {"type":"Toggle","id":"dev17","x":192,"y":464,"label":"adr3","state":{"on":false}},
    {"type":"Toggle","id":"dev18","x":192,"y":496,"label":"adr4","state":{"on":false}},
    {"type":"Toggle","id":"dev19","x":192,"y":528,"label":"adr5","state":{"on":false}},
    {"type":"Toggle","id":"dev20","x":176,"y":80,"label":"d0","state":{"on":false}},
    {"type":"Toggle","id":"dev21","x":176,"y":112,"label":"d1","state":{"on":false}},
    {"type":"Toggle","id":"dev22","x":176,"y":144,"label":"d2","state":{"on":false}},
    {"type":"Toggle","id":"dev23","x":176,"y":176,"label":"d3","state":{"on":false}},
    {"type":"Toggle","id":"dev24","x":176,"y":208,"label":"d4","state":{"on":false}},
    {"type":"Toggle","id":"dev25","x":176,"y":240,"label":"d5","state":{"on":false}},
    {"type":"Toggle","id":"dev26","x":176,"y":272,"label":"d6","state":{"on":false}},
    {"type":"Toggle","id":"dev27","x":176,"y":304,"label":"d7","state":{"on":false}},
    {"type":"Toggle","id":"dev28","x":192,"y":560,"label":"adr6","state":{"on":false}},
    {"type":"Toggle","id":"dev29","x":192,"y":592,"label":"adr7","state":{"on":false}}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev20.out0"},
    {"from":"dev1.in1","to":"dev21.out0"},
    {"from":"dev1.in2","to":"dev22.out0"},
    {"from":"dev1.in3","to":"dev23.out0"},
    {"from":"dev1.in4","to":"dev24.out0"},
    {"from":"dev1.in5","to":"dev25.out0"},
    {"from":"dev1.in6","to":"dev26.out0"},
    {"from":"dev1.in7","to":"dev27.out0"},
    {"from":"dev2.in0","to":"dev11.out0"},
    {"from":"dev3.in0","to":"dev2.out0"},
    {"from":"dev4.in0","to":"dev2.out1"},
    {"from":"dev5.in0","to":"dev2.out2"},
    {"from":"dev6.in0","to":"dev2.out3"},
    {"from":"dev7.in0","to":"dev2.out4"},
    {"from":"dev8.in0","to":"dev2.out5"},
    {"from":"dev9.in0","to":"dev2.out6"},
    {"from":"dev10.in0","to":"dev2.out7"},
    {"from":"dev11.in0","to":"dev1.out0"},
    {"from":"dev11.in1","to":"dev14.out0"},
    {"from":"dev11.in2","to":"dev15.out0"},
    {"from":"dev11.in3","to":"dev16.out0"},
    {"from":"dev11.in4","to":"dev17.out0"},
    {"from":"dev11.in5","to":"dev18.out0"},
    {"from":"dev11.in6","to":"dev19.out0"},
    {"from":"dev11.in7","to":"dev28.out0"},
    {"from":"dev11.in8","to":"dev29.out0"},
    {"from":"dev11.in9","to":"dev12.out0"},
    {"from":"dev11.in10","to":"dev13.out0"},
    {"from":"dev12.in0","to":"dev0.out0"},
    {"from":"dev13.in0","to":"dev0.out0"},
    {"from":"dev14.in0","to":"dev0.out0"},
    {"from":"dev15.in0","to":"dev0.out0"},
    {"from":"dev16.in0","to":"dev0.out0"},
    {"from":"dev17.in0","to":"dev0.out0"},
    {"from":"dev18.in0","to":"dev0.out0"},
    {"from":"dev19.in0","to":"dev0.out0"},
    {"from":"dev20.in0","to":"dev0.out0"},
    {"from":"dev21.in0","to":"dev0.out0"},
    {"from":"dev22.in0","to":"dev0.out0"},
    {"from":"dev23.in0","to":"dev0.out0"},
    {"from":"dev24.in0","to":"dev0.out0"},
    {"from":"dev25.in0","to":"dev0.out0"},
    {"from":"dev26.in0","to":"dev0.out0"},
    {"from":"dev27.in0","to":"dev0.out0"},
    {"from":"dev28.in0","to":"dev0.out0"},
    {"from":"dev29.in0","to":"dev0.out0"}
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
