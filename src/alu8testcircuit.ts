import {simcir} from 'simcirjs'
import './nandonly'
import { Device } from './device'
import {
  NotDevice,
  AndDevice,
  OrDevice,
  XorDevice,
  MuxDevice,
  DMuxDevice,
  Not8Device,
  And8Device,
  Or8Device,
  Or8WayDevice,
  Mux2Way8Device,
  HalfAdderDevice,
  FullAdderDevice,
  Add8Device,
  CZero8Device,
  CFlip8Device,
} from './device'

const kDevices: Array<Device> = [
  NotDevice,
  AndDevice,
  OrDevice,
  XorDevice,
  MuxDevice,
  DMuxDevice,
  Not8Device,
  And8Device,
  Or8Device,
  Or8WayDevice,
  Mux2Way8Device,
  HalfAdderDevice,
  FullAdderDevice,
  Add8Device,
  CZero8Device,
  CFlip8Device,

  // CZeroFlip8
  {
    name: 'CZeroFlip8',
    width: 600,
    height: 200,
    noRender:true,
    noToolbox: true,
    "devices":[
      {"type":"In","id":"dev0","x":24,"y":24,"label":"x"},
      {"type":"In","id":"dev1","x":24,"y":72,"label":"zx"},
      {"type":"In","id":"dev2","x":24,"y":120,"label":"nx"},
      {"type":"CZero8","id":"dev3","x":80,"y":48,"label":"CZero8"},
      {"type":"CFlip8","id":"dev4","x":176,"y":48,"label":"CFlip8"},
      {"type":"Out","id":"dev5","x":264,"y":48,"label":"o"}
    ],
    "connectors":[
      {"from":"dev3.in0","to":"dev0.out0"},
      {"from":"dev3.in1","to":"dev1.out0"},
      {"from":"dev4.in0","to":"dev3.out0"},
      {"from":"dev4.in1","to":"dev2.out0"},
      {"from":"dev5.in0","to":"dev4.out0"}
    ],
  },

  // ALU8
  {
    name: 'ALU8',
    width: 770,
    height: 500,
    "devices":[
      {"type":"In","id":"dev0","x":24,"y":368,"label":"f"},
      {"type":"In","id":"dev1","x":24,"y":416,"label":"no"},
      {"type":"Out","id":"dev2","x":616,"y":232,"label":"zr"},
      {"type":"Or8Way","id":"dev3","x":512,"y":232,"label":"Or8Way"},
      {"type":"NOT","id":"dev4","x":552,"y":232,"label":"NOT"},
      {"type":"BusIn","id":"dev5","x":512,"y":280,"label":"BusIn"},
      {"type":"CZeroFlip8","id":"dev6","x":96,"y":224,"label":"CZeroFlip8"},
      {"type":"In","id":"dev7","x":24,"y":232,"label":"zy"},
      {"type":"In","id":"dev8","x":24,"y":280,"label":"ny"},
      {"type":"In","id":"dev9","x":24,"y":72,"label":"zx"},
      {"type":"In","id":"dev10","x":24,"y":120,"label":"nx"},
      {"type":"In","id":"dev11","x":24,"y":24,"label":"x"},
      {"type":"In","id":"dev12","x":24,"y":184,"label":"y"},
      {"type":"And8","id":"dev13","x":216,"y":88,"label":"And8"},
      {"type":"CFlip8","id":"dev14","x":408,"y":224,"label":"CFlip8"},
      {"type":"Out","id":"dev15","x":616,"y":328,"label":"ng"},
      {"type":"Out","id":"dev16","x":616,"y":96,"label":"o"},
      {"type":"Add8","id":"dev17","x":200,"y":192,"label":"Add8"},
      {"type":"Mux2Way8","id":"dev18","x":312,"y":184,"label":"Mux2Way8"},
      {"type":"CZeroFlip8","id":"dev19","x":96,"y":64,"label":"CZeroFlip8"}
    ],
    "connectors":[
      {"from":"dev2.in0","to":"dev4.out0"},
      {"from":"dev3.in0","to":"dev14.out0"},
      {"from":"dev4.in0","to":"dev3.out0"},
      {"from":"dev5.in0","to":"dev14.out0"},
      {"from":"dev6.in0","to":"dev12.out0"},
      {"from":"dev6.in1","to":"dev7.out0"},
      {"from":"dev6.in2","to":"dev8.out0"},
      {"from":"dev13.in0","to":"dev19.out0"},
      {"from":"dev13.in1","to":"dev6.out0"},
      {"from":"dev14.in0","to":"dev18.out0"},
      {"from":"dev14.in1","to":"dev1.out0"},
      {"from":"dev15.in0","to":"dev5.out7"},
      {"from":"dev16.in0","to":"dev14.out0"},
      {"from":"dev17.in1","to":"dev19.out0"},
      {"from":"dev17.in2","to":"dev6.out0"},
      {"from":"dev18.in0","to":"dev13.out0"},
      {"from":"dev18.in1","to":"dev17.out0"},
      {"from":"dev18.in2","to":"dev0.out0"},
      {"from":"dev19.in0","to":"dev11.out0"},
      {"from":"dev19.in1","to":"dev9.out0"},
      {"from":"dev19.in2","to":"dev10.out0"}
    ],
  },
]

const AluTestCircuit = {
  width:900,
  height:700,
  noToolbox: true,
  showToolbox:false,
  "devices":[
    {"type":"LED","id":"dev0","x":408,"y":256,"label":"Zero"},
    {"type":"LED","id":"dev1","x":408,"y":304,"label":"Negative"},
    {"type":"Toggle","id":"dev2","x":80,"y":80,"label":"zx","state":{"on":false}},
    {"type":"Toggle","id":"dev3","x":80,"y":128,"label":"nx","state":{"on":false}},
    {"type":"Toggle","id":"dev4","x":80,"y":248,"label":"zy","state":{"on":false}},
    {"type":"Toggle","id":"dev5","x":80,"y":296,"label":"ny","state":{"on":false}},
    {"type":"Toggle","id":"dev6","x":80,"y":360,"label":"f","state":{"on":true}},
    {"type":"Toggle","id":"dev7","x":80,"y":408,"label":"no","state":{"on":false}},
    {"type":"ALU8","id":"dev8","x":240,"y":192,"label":"ALU8"},
    {"type":"Toggle","dataWidth":8,"id":"dev9","x":24,"y":24,"label":"x","state":{"on":false}},
    {"type":"LED","dataWidth":8,"id":"dev10","x":352,"y":208,"label":"result"},
    {"type":"Toggle","dataWidth":8,"id":"dev11","x":24,"y":192,"label":"y","state":{"on":false}}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev8.out1"},
    {"from":"dev1.in0","to":"dev8.out2"},
    {"from":"dev8.in0","to":"dev9.out0"},
    {"from":"dev8.in1","to":"dev2.out0"},
    {"from":"dev8.in2","to":"dev3.out0"},
    {"from":"dev8.in3","to":"dev11.out0"},
    {"from":"dev8.in4","to":"dev4.out0"},
    {"from":"dev8.in5","to":"dev5.out0"},
    {"from":"dev8.in6","to":"dev6.out0"},
    {"from":"dev8.in7","to":"dev7.out0"},
    {"from":"dev10.in0","to":"dev8.out0"}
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

const $s = simcir
const $ = $s.$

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
    appendChildElement(mainElem, 'section', section => {
      appendChildElement(section, 'div', div => {
        div.classList.add('simcir')
        div.style.width = '100%'
        div.style.height = '100%'

        // iframeで埋め込まれてない場合はツールボックスを表示させる
        AluTestCircuit.showToolbox = !isInsideIframe()

        $s.setupSimcir($(div), AluTestCircuit)
      })
    })
  }
}

window.addEventListener('load', onload)
