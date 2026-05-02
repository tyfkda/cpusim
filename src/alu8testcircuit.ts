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
  width:700,
  height:600,
  showToolbox:false,
  "devices":[
    {"type":"BusOut","id":"dev0",x:440,y:24,"label":"BusOut"},
    {"type":"BusIn","id":"dev1",x:448,y:392,"label":"BusIn"},
    {"type":"LED","id":"dev2",x:336,y:488,"label":"o7"},
    {"type":"LED","id":"dev3",x:368,y:488,"label":"o6"},
    {"type":"LED","id":"dev4",x:400,y:488,"label":"o5"},
    {"type":"LED","id":"dev5",x:432,y:488,"label":"o4"},
    {"type":"LED","id":"dev6",x:464,y:488,"label":"o3"},
    {"type":"LED","id":"dev7",x:496,y:488,"label":"o2"},
    {"type":"LED","id":"dev8",x:528,y:488,"label":"o1"},
    {"type":"LED","id":"dev9",x:560,y:488,"label":"o0"},
    {"type":"DC","id":"dev10",x:24,y:48,"label":"DC"},
    {"type":"BusOut","id":"dev11",x:440,y:112,"label":"BusOut"},
    {"type":"DC","id":"dev12",x:24,y:136,"label":"DC"},
    {"type":"LED","id":"dev13",x:448,y:296,"label":"Zero"},
    {"type":"LED","id":"dev14",x:448,y:344,"label":"Negative"},
    {"type":"Toggle","id":"dev15",x:160,y:88,"label":"x7","state":{on:false}},
    {"type":"Toggle","id":"dev16",x:192,y:88,"label":"x6","state":{on:false}},
    {"type":"Toggle","id":"dev17",x:224,y:88,"label":"x5","state":{on:true}},
    {"type":"Toggle","id":"dev18",x:256,y:88,"label":"x4","state":{on:true}},
    {"type":"Toggle","id":"dev19",x:288,y:88,"label":"x3","state":{on:false}},
    {"type":"Toggle","id":"dev20",x:320,y:88,"label":"x2","state":{on:false}},
    {"type":"Toggle","id":"dev21",x:352,y:88,"label":"x1","state":{on:false}},
    {"type":"Toggle","id":"dev22",x:384,y:88,"label":"x0","state":{on:true}},
    {"type":"Toggle","id":"dev23",x:160,y:176,"label":"y7","state":{on:false}},
    {"type":"Toggle","id":"dev24",x:192,y:176,"label":"y6","state":{on:true}},
    {"type":"Toggle","id":"dev25",x:224,y:176,"label":"y5","state":{on:true}},
    {"type":"Toggle","id":"dev26",x:256,y:176,"label":"y4","state":{on:false}},
    {"type":"Toggle","id":"dev27",x:288,y:176,"label":"y3","state":{on:false}},
    {"type":"Toggle","id":"dev28",x:320,y:176,"label":"y2","state":{on:true}},
    {"type":"Toggle","id":"dev29",x:352,y:176,"label":"y1","state":{on:true}},
    {"type":"Toggle","id":"dev30",x:384,y:176,"label":"y0","state":{on:true}},
    {"type":"Toggle","id":"dev31",x:80,y:216,"label":"zx","state":{on:false}},
    {"type":"Toggle","id":"dev32",x:80,y:264,"label":"nx","state":{on:false}},
    {"type":"Toggle","id":"dev33",x:80,y:320,"label":"zy","state":{on:false}},
    {"type":"Toggle","id":"dev34",x:80,y:368,"label":"ny","state":{on:false}},
    {"type":"Toggle","id":"dev35",x:80,y:432,"label":"f","state":{on:true}},
    {"type":"Toggle","id":"dev36",x:80,y:480,"label":"no","state":{on:false}},
    {"type":"ALU8","id":"dev37",x:240,y:280,"label":"ALU8"},
  ],
  connectors:[
    {"from":"dev0.in0","to":"dev22.out0"},
    {"from":"dev0.in1","to":"dev21.out0"},
    {"from":"dev0.in2","to":"dev20.out0"},
    {"from":"dev0.in3","to":"dev19.out0"},
    {"from":"dev0.in4","to":"dev18.out0"},
    {"from":"dev0.in5","to":"dev17.out0"},
    {"from":"dev0.in6","to":"dev16.out0"},
    {"from":"dev0.in7","to":"dev15.out0"},
    {"from":"dev1.in0","to":"dev37.out0"},
    {"from":"dev2.in0","to":"dev1.out7"},
    {"from":"dev3.in0","to":"dev1.out6"},
    {"from":"dev4.in0","to":"dev1.out5"},
    {"from":"dev5.in0","to":"dev1.out4"},
    {"from":"dev6.in0","to":"dev1.out3"},
    {"from":"dev7.in0","to":"dev1.out2"},
    {"from":"dev8.in0","to":"dev1.out1"},
    {"from":"dev9.in0","to":"dev1.out0"},
    {"from":"dev11.in0","to":"dev30.out0"},
    {"from":"dev11.in1","to":"dev29.out0"},
    {"from":"dev11.in2","to":"dev28.out0"},
    {"from":"dev11.in3","to":"dev27.out0"},
    {"from":"dev11.in4","to":"dev26.out0"},
    {"from":"dev11.in5","to":"dev25.out0"},
    {"from":"dev11.in6","to":"dev24.out0"},
    {"from":"dev11.in7","to":"dev23.out0"},
    {"from":"dev13.in0","to":"dev37.out1"},
    {"from":"dev14.in0","to":"dev37.out2"},
    {"from":"dev15.in0","to":"dev10.out0"},
    {"from":"dev16.in0","to":"dev10.out0"},
    {"from":"dev17.in0","to":"dev10.out0"},
    {"from":"dev18.in0","to":"dev10.out0"},
    {"from":"dev19.in0","to":"dev10.out0"},
    {"from":"dev20.in0","to":"dev10.out0"},
    {"from":"dev21.in0","to":"dev10.out0"},
    {"from":"dev22.in0","to":"dev10.out0"},
    {"from":"dev23.in0","to":"dev12.out0"},
    {"from":"dev24.in0","to":"dev12.out0"},
    {"from":"dev25.in0","to":"dev12.out0"},
    {"from":"dev26.in0","to":"dev12.out0"},
    {"from":"dev27.in0","to":"dev12.out0"},
    {"from":"dev28.in0","to":"dev12.out0"},
    {"from":"dev29.in0","to":"dev12.out0"},
    {"from":"dev30.in0","to":"dev12.out0"},
    {"from":"dev31.in0","to":"dev12.out0"},
    {"from":"dev32.in0","to":"dev12.out0"},
    {"from":"dev33.in0","to":"dev12.out0"},
    {"from":"dev34.in0","to":"dev12.out0"},
    {"from":"dev35.in0","to":"dev12.out0"},
    {"from":"dev36.in0","to":"dev12.out0"},
    {"from":"dev37.in0","to":"dev0.out0"},
    {"from":"dev37.in1","to":"dev31.out0"},
    {"from":"dev37.in2","to":"dev32.out0"},
    {"from":"dev37.in3","to":"dev11.out0"},
    {"from":"dev37.in4","to":"dev33.out0"},
    {"from":"dev37.in5","to":"dev34.out0"},
    {"from":"dev37.in6","to":"dev35.out0"},
    {"from":"dev37.in7","to":"dev36.out0"},
  ],
}

function appendChildElement(parent: HTMLElement, elementType: string,
                            ctor?: (elem: HTMLElement) => void): HTMLElement {
  const elem = document.createElement(elementType)
  if (ctor != null)
    ctor(elem)
  parent.appendChild(elem)
  return elem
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
        simcir.registerDevice(name, device)
      if (!device.noToolbox)
        nextToolbox = [{type: name}].concat(toolbox)
    }
    toolbox = nextToolbox
  }

  const mainElem = document.getElementById('main')
  if (mainElem) {
    appendChildElement(mainElem, 'section', section => {
      appendChildElement(section, 'div', div => {
        div.classList.add('simcir')
        div.style.width = '100%'
        div.style.height = '100%'
        simcir.setupSimcir([div], AluTestCircuit)
      })
    })
  }
}

window.addEventListener('load', onload)
