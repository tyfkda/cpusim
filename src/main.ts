import {simcir} from 'simcirjs'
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
  DffETDevice,

  BitDevice,
  BitWithForceDevice,
  Register8Device,
  RAM2Device,
  RAM4Device,
  RAM8Device,
  RAM16Device,

  PC16Device,
} from './device'

const AluTestCircuit: Device = {
  name: 'AluTestCircuit',
  width: 1024,
  height: 800,
  noToolbox: true,
  "devices":[
    {"type":"LED","id":"dev0","x":448,"y":296,"label":"Zero"},
    {"type":"LED","id":"dev1","x":448,"y":344,"label":"Negative"},
    {"type":"Toggle","id":"dev2","x":80,"y":216,"label":"zx","state":{"on":false}},
    {"type":"Toggle","id":"dev3","x":80,"y":264,"label":"nx","state":{"on":false}},
    {"type":"Toggle","id":"dev4","x":80,"y":320,"label":"zy","state":{"on":false}},
    {"type":"Toggle","id":"dev5","x":80,"y":368,"label":"ny","state":{"on":false}},
    {"type":"Toggle","id":"dev6","x":80,"y":432,"label":"f","state":{"on":true}},
    {"type":"Toggle","id":"dev7","x":80,"y":480,"label":"no","state":{"on":false}},
    {"type":"ALU","id":"dev8","x":240,"y":280,"label":"ALU"},
    {"type":"LED","id":"dev9","x":112,"y":592,"label":"o15"},
    {"type":"LED","id":"dev10","x":144,"y":592,"label":"o14"},
    {"type":"LED","id":"dev11","x":176,"y":592,"label":"o13"},
    {"type":"LED","id":"dev12","x":208,"y":592,"label":"o12"},
    {"type":"LED","id":"dev13","x":240,"y":592,"label":"o11"},
    {"type":"LED","id":"dev14","x":272,"y":592,"label":"o10"},
    {"type":"LED","id":"dev15","x":304,"y":592,"label":"o9"},
    {"type":"LED","id":"dev16","x":336,"y":592,"label":"o8"},
    {"type":"LED","id":"dev17","x":368,"y":592,"label":"o7"},
    {"type":"LED","id":"dev18","x":400,"y":592,"label":"o6"},
    {"type":"LED","id":"dev19","x":432,"y":592,"label":"o5"},
    {"type":"LED","id":"dev20","x":464,"y":592,"label":"o4"},
    {"type":"LED","id":"dev21","x":496,"y":592,"label":"o3"},
    {"type":"LED","id":"dev22","x":528,"y":592,"label":"o2"},
    {"type":"LED","id":"dev23","x":560,"y":592,"label":"o1"},
    {"type":"LED","id":"dev24","x":592,"y":592,"label":"o0"},
    {"type":"BusOut","id":"dev25","x":632,"y":32,"numInputs":16,"label":"BusOut16"},
    {"type":"Toggle","id":"dev26","x":536,"y":32,"label":"x0","state":{"on":true}},
    {"type":"Toggle","id":"dev27","x":504,"y":32,"label":"x1","state":{"on":false}},
    {"type":"Toggle","id":"dev28","x":472,"y":32,"label":"x2","state":{"on":false}},
    {"type":"Toggle","id":"dev29","x":440,"y":32,"label":"x3","state":{"on":false}},
    {"type":"Toggle","id":"dev30","x":408,"y":32,"label":"x4","state":{"on":true}},
    {"type":"Toggle","id":"dev31","x":376,"y":32,"label":"x5","state":{"on":true}},
    {"type":"Toggle","id":"dev32","x":344,"y":32,"label":"x6","state":{"on":false}},
    {"type":"Toggle","id":"dev33","x":312,"y":32,"label":"x7","state":{"on":false}},
    {"type":"Toggle","id":"dev34","x":536,"y":120,"label":"y0","state":{"on":true}},
    {"type":"Toggle","id":"dev35","x":504,"y":120,"label":"y1","state":{"on":true}},
    {"type":"Toggle","id":"dev36","x":472,"y":120,"label":"y2","state":{"on":true}},
    {"type":"Toggle","id":"dev37","x":440,"y":120,"label":"y3","state":{"on":false}},
    {"type":"Toggle","id":"dev38","x":408,"y":120,"label":"y4","state":{"on":false}},
    {"type":"Toggle","id":"dev39","x":376,"y":120,"label":"y5","state":{"on":true}},
    {"type":"Toggle","id":"dev40","x":344,"y":120,"label":"y6","state":{"on":true}},
    {"type":"Toggle","id":"dev41","x":312,"y":120,"label":"y7","state":{"on":false}},
    {"type":"BusIn","id":"dev42","x":448,"y":400,"numOutputs":16,"label":"BusIn16"},
    {"type":"Toggle","id":"dev43","x":280,"y":32,"label":"x8","state":{"on":false}},
    {"type":"Toggle","id":"dev44","x":248,"y":32,"label":"x9","state":{"on":false}},
    {"type":"Toggle","id":"dev45","x":216,"y":32,"label":"x10","state":{"on":false}},
    {"type":"Toggle","id":"dev46","x":184,"y":32,"label":"x11","state":{"on":false}},
    {"type":"Toggle","id":"dev47","x":152,"y":32,"label":"x12","state":{"on":false}},
    {"type":"Toggle","id":"dev48","x":120,"y":32,"label":"x13","state":{"on":false}},
    {"type":"Toggle","id":"dev49","x":88,"y":32,"label":"x14","state":{"on":false}},
    {"type":"Toggle","id":"dev50","x":56,"y":32,"label":"x15","state":{"on":false}},
    {"type":"Toggle","id":"dev51","x":280,"y":120,"label":"y8","state":{"on":false}},
    {"type":"Toggle","id":"dev52","x":248,"y":120,"label":"y9","state":{"on":false}},
    {"type":"Toggle","id":"dev53","x":216,"y":120,"label":"y10","state":{"on":false}},
    {"type":"Toggle","id":"dev54","x":184,"y":120,"label":"y11","state":{"on":false}},
    {"type":"Toggle","id":"dev55","x":152,"y":120,"label":"y12","state":{"on":false}},
    {"type":"Toggle","id":"dev56","x":120,"y":120,"label":"y13","state":{"on":false}},
    {"type":"Toggle","id":"dev57","x":88,"y":120,"label":"y14","state":{"on":false}},
    {"type":"Toggle","id":"dev58","x":56,"y":120,"label":"y15","state":{"on":false}},
    {"type":"BusOut","id":"dev59","x":632,"y":184,"numInputs":16,"label":"BusOut16"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev8.out1"},
    {"from":"dev1.in0","to":"dev8.out2"},
    {"from":"dev8.in0","to":"dev25.out0"},
    {"from":"dev8.in1","to":"dev2.out0"},
    {"from":"dev8.in2","to":"dev3.out0"},
    {"from":"dev8.in3","to":"dev59.out0"},
    {"from":"dev8.in4","to":"dev4.out0"},
    {"from":"dev8.in5","to":"dev5.out0"},
    {"from":"dev8.in6","to":"dev6.out0"},
    {"from":"dev8.in7","to":"dev7.out0"},
    {"from":"dev9.in0","to":"dev42.out15"},
    {"from":"dev10.in0","to":"dev42.out14"},
    {"from":"dev11.in0","to":"dev42.out13"},
    {"from":"dev12.in0","to":"dev42.out12"},
    {"from":"dev13.in0","to":"dev42.out11"},
    {"from":"dev14.in0","to":"dev42.out10"},
    {"from":"dev15.in0","to":"dev42.out9"},
    {"from":"dev16.in0","to":"dev42.out8"},
    {"from":"dev17.in0","to":"dev42.out7"},
    {"from":"dev18.in0","to":"dev42.out6"},
    {"from":"dev19.in0","to":"dev42.out5"},
    {"from":"dev20.in0","to":"dev42.out4"},
    {"from":"dev21.in0","to":"dev42.out3"},
    {"from":"dev22.in0","to":"dev42.out2"},
    {"from":"dev23.in0","to":"dev42.out1"},
    {"from":"dev24.in0","to":"dev42.out0"},
    {"from":"dev25.in0","to":"dev26.out0"},
    {"from":"dev25.in1","to":"dev27.out0"},
    {"from":"dev25.in2","to":"dev28.out0"},
    {"from":"dev25.in3","to":"dev29.out0"},
    {"from":"dev25.in4","to":"dev30.out0"},
    {"from":"dev25.in5","to":"dev31.out0"},
    {"from":"dev25.in6","to":"dev32.out0"},
    {"from":"dev25.in7","to":"dev33.out0"},
    {"from":"dev25.in8","to":"dev43.out0"},
    {"from":"dev25.in9","to":"dev44.out0"},
    {"from":"dev25.in10","to":"dev45.out0"},
    {"from":"dev25.in11","to":"dev46.out0"},
    {"from":"dev25.in12","to":"dev47.out0"},
    {"from":"dev25.in13","to":"dev48.out0"},
    {"from":"dev25.in14","to":"dev49.out0"},
    {"from":"dev25.in15","to":"dev50.out0"},
    {"from":"dev42.in0","to":"dev8.out0"},
    {"from":"dev59.in0","to":"dev34.out0"},
    {"from":"dev59.in1","to":"dev35.out0"},
    {"from":"dev59.in2","to":"dev36.out0"},
    {"from":"dev59.in3","to":"dev37.out0"},
    {"from":"dev59.in4","to":"dev38.out0"},
    {"from":"dev59.in5","to":"dev39.out0"},
    {"from":"dev59.in6","to":"dev40.out0"},
    {"from":"dev59.in7","to":"dev41.out0"},
    {"from":"dev59.in8","to":"dev51.out0"},
    {"from":"dev59.in9","to":"dev52.out0"},
    {"from":"dev59.in10","to":"dev53.out0"},
    {"from":"dev59.in11","to":"dev54.out0"},
    {"from":"dev59.in12","to":"dev55.out0"},
    {"from":"dev59.in13","to":"dev56.out0"},
    {"from":"dev59.in14","to":"dev57.out0"},
    {"from":"dev59.in15","to":"dev58.out0"}
  ]
}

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

const CPUDevice: Device = {
  name: 'CPU',
  width: 1024,
  height: 800,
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
    {"type":"Mux2Way16","id":"dev34","x":504,"y":336,"label":"Mux2Way16"}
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
    {"from":"dev4.in0","to":"dev27.out3"},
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
    {"from":"dev34.in2","to":"dev27.out12"}
  ]
}

const ComputerDevice: Device = {
  name: 'Computer',
  width: 1200,
  height: 900,
  "devices":[
    {"type":"RAM","sizeBits":15,"dataWidth":16,"label":"RAM","id":"dev0","x":320,"y":48},
    {"type":"RAM","sizeBits":15,"dataWidth":16,"label":"PROG","id":"dev1","x":96,"y":16},
    {"type":"In","id":"dev2","x":96,"y":96,"label":"reset"},
    {"type":"In","id":"dev3","x":96,"y":160,"label":"CLK"},
    {"type":"PushOn","id":"dev4","x":40,"y":96,"label":"PushOn"},
    {"type":"PushOn","id":"dev5","x":40,"y":160,"label":"PushOn"},
    {"type":"CPU","id":"dev6","x":208,"y":32,"label":"CPU"}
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
  DffETDevice,

  BitDevice,
  BitWithForceDevice,
  Register8Device,
  // RAM2Device,
  // RAM4Device,
  // RAM8Device,
  // RAM16Device,

  // AluTestCircuit,
  // RamTestDevice,

  PC16Device,
  CPUDevice,
  ComputerDevice,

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

const $s = simcir
const $ = $s.$

function onload() {
  const mainElem = document.getElementById('main')
  if (!mainElem)
    return

  let toolbox: Array<any> = [
    {"type":"LED", "dataWidth": 16, "label": "LED16"},
    {"type":"Toggle", "dataWidth": 16, "label": "Toggle16"},

    {"type":"RAM", "sizeBit": 8, "label": "RAM[256:8]"},
    {"type":"Register", "dataWidth": 16, "label": "Register16"},
    {"type":"NAND"},
    {"type":"In"},
    {"type":"Out"},
    {"type":"DC"},
    {"type":"LED"},
    {"type":"Toggle"},
    {"type":"OSC"},
    {"type":"BusIn"},
    {"type":"BusOut"},
    {"type":"BusIn", "numOutputs": 16, "label": "BusIn16"},
    {"type":"BusOut", "numInputs": 16, "label": "BusOut16"},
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

    if (!device.noRender) {
      appendChildElement(mainElem, 'section', section => {
        appendChildElement(section, 'h3', title => title.innerText = device.name)
        appendChildElement(section, 'div', div => {
          div.classList.add('simcir')
          div.style.width = '100%'
          div.style.height = `${height}px`
          $s.setupSimcir($(div), device)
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
