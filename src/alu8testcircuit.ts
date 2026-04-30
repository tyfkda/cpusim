import {simcir} from 'simcirjs'
import './nandonly'

function drawNOT(g: any, x: number, y: number, width: number, height: number) {
  g.moveTo(x - 1, y)
  g.lineTo(x - 1 + width - 2, y + height / 2)
  g.lineTo(x - 1, y + height)
  g.lineTo(x - 1, y)
  g.closePath(true)

  g.drawCircle(x + width - 1, y + height / 2, 2)
}

function drawAND(g: any, x: number, y: number, width: number, height: number) {
  g.moveTo(x, y)
  g.curveTo(x + width, y, x + width, y + height / 2)
  g.curveTo(x + width, y + height, x, y + height)
  g.lineTo(x, y)
  g.closePath(true)
}

function drawOR(g: any, x: number, y: number, width: number, height: number) {
  const depth = width * 0.2
  g.moveTo(x, y)
  g.curveTo(x + width - depth, y, x + width, y + height / 2)
  g.curveTo(x + width - depth, y + height, x, y + height)
  g.curveTo(x + depth, y + height, x + depth, y + height / 2)
  g.curveTo(x + depth, y, x, y)
  g.closePath(true)
}

function drawXOR(g: any, x: number, y: number, width: number, height: number) {
  drawOR(g, x + 3, y, width - 3, height)
  const depth = (width - 3) * 0.2
  g.moveTo(x, y + height)
  g.curveTo(x + depth, y + height, x + depth, y + height / 2)
  g.curveTo(x + depth, y, x, y)
  g.closePath()
}

type DeviceRef = {
  type: string
  id: string
  x: number
  y: number
  label: string
  state?: object
  inPort?: object
}
type Connector = {
  from: string
  to: string
}
type ToolboxElem = {type: string}
type Device = {
  name: string
  toolbox?: Array<ToolboxElem>
  width?: number
  height?: number
  chipWidth?: number
  halfPitch?: boolean
  draw?: (g: any, x: number, y: number, width: number, height: number) => void
  noRender?: boolean
  noRegister?: boolean
  noToolbox?: boolean
  devices: Array<DeviceRef>
  connectors: Array<Connector>
}

const kDevices: Array<Device> = [
  // NAND
  {
    name: 'NAND',
    noRegister: true,
    noToolbox: true,
    "devices":[
      {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
      {"type":"DC","id":"dev1","x":16,"y":48,"label":"DC"},
      {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"Toggle","state":{"on":false}},
      {"type":"In","id":"dev3","x":112,"y":24,"label":""},
      {"type":"In","id":"dev4","x":112,"y":72,"label":""},
      {"type":"NAND","id":"dev5","x":160,"y":48,"label":"NAND"},
      {"type":"Out","id":"dev6","x":208,"y":48,"label":"Out"},
      {"type":"LED","id":"dev7","x":256,"y":48,"label":"LED"}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev1.out0"},
      {"from":"dev2.in0","to":"dev1.out0"},
      {"from":"dev3.in0","to":"dev0.out0"},
      {"from":"dev4.in0","to":"dev2.out0"},
      {"from":"dev5.in0","to":"dev3.out0"},
      {"from":"dev5.in1","to":"dev4.out0"},
      {"from":"dev6.in0","to":"dev5.out0"},
      {"from":"dev7.in0","to":"dev6.out0"}
    ],
  },

  // NOT
  {
    name: 'NOT',
    width: 500,
    height: 100,
    // Custom draw
    chipWidth: 2,
    draw: drawNOT,
    "devices":[
      {"type":"DC","id":"dev0","x":16,"y":24,"label":"DC"},
      {"type":"Toggle","id":"dev1","x":64,"y":24,"label":"Toggle","state":{"on":false}},
      {"type":"In","id":"dev2","x":112,"y":24,"label":""},
      {"type":"NAND","id":"dev3","x":160,"y":24,"label":"NAND"},
      {"type":"Out","id":"dev4","x":208,"y":24,"label":""},
      {"type":"LED","id":"dev5","x":256,"y":24,"label":"LED"}
    ],
    "connectors":[
      {"from":"dev1.in0","to":"dev0.out0"},
      {"from":"dev2.in0","to":"dev1.out0"},
      {"from":"dev3.in0","to":"dev2.out0"},
      {"from":"dev3.in1","to":"dev2.out0"},
      {"from":"dev4.in0","to":"dev3.out0"},
      {"from":"dev5.in0","to":"dev4.out0"}
    ],
  },

  // AND
  {
    name: 'AND',
    width: 500,
    height: 150,
    // Custom draw
    chipWidth: 2,
    draw: drawAND,
    "devices":[
      {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
      {"type":"NAND","id":"dev1","x":160,"y":48,"label":"NAND"},
      {"type":"DC","id":"dev2","x":16,"y":48,"label":"DC"},
      {"type":"Toggle","id":"dev3","x":64,"y":72,"label":"Toggle","state":{"on":false}},
      {"type":"In","id":"dev4","x":112,"y":24,"label":""},
      {"type":"In","id":"dev5","x":112,"y":72,"label":""},
      {"type":"NOT","id":"dev6","x":208,"y":48,"label":"NOT"},
      {"type":"LED","id":"dev7","x":304,"y":48,"label":"LED"},
      {"type":"Out","id":"dev8","x":256,"y":48,"label":""}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev2.out0"},
      {"from":"dev1.in0","to":"dev4.out0"},
      {"from":"dev1.in1","to":"dev5.out0"},
      {"from":"dev3.in0","to":"dev2.out0"},
      {"from":"dev4.in0","to":"dev0.out0"},
      {"from":"dev5.in0","to":"dev3.out0"},
      {"from":"dev6.in0","to":"dev1.out0"},
      {"from":"dev7.in0","to":"dev8.out0"},
      {"from":"dev8.in0","to":"dev6.out0"}
    ],
  },

  // OR
  {
    name: 'OR',
    width: 500,
    height: 150,
    // Custom draw
    chipWidth: 2,
    draw: drawOR,
    "devices":[
      {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
      {"type":"DC","id":"dev1","x":16,"y":48,"label":"DC"},
      {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"Toggle","state":{"on":false}},
      {"type":"In","id":"dev3","x":112,"y":24,"label":""},
      {"type":"In","id":"dev4","x":112,"y":72,"label":""},
      {"type":"LED","id":"dev5","x":304,"y":48,"label":"LED"},
      {"type":"Out","id":"dev6","x":256,"y":48,"label":""},
      {"type":"NAND","id":"dev7","x":208,"y":48,"label":"NAND"},
      {"type":"NOT","id":"dev8","x":160,"y":24,"label":"NOT"},
      {"type":"NOT","id":"dev9","x":160,"y":72,"label":"NOT"}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev1.out0"},
      {"from":"dev2.in0","to":"dev1.out0"},
      {"from":"dev3.in0","to":"dev0.out0"},
      {"from":"dev4.in0","to":"dev2.out0"},
      {"from":"dev5.in0","to":"dev6.out0"},
      {"from":"dev6.in0","to":"dev7.out0"},
      {"from":"dev7.in0","to":"dev8.out0"},
      {"from":"dev7.in1","to":"dev9.out0"},
      {"from":"dev8.in0","to":"dev3.out0"},
      {"from":"dev9.in0","to":"dev4.out0"}
    ],
  },

  // XOR
  {
    name: 'XOR',
    width: 500,
    height: 150,
    // Custom draw
    chipWidth: 2,
    draw: drawXOR,
    "devices":[
      {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
      {"type":"DC","id":"dev1","x":16,"y":48,"label":"DC"},
      {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"Toggle","state":{"on":false}},
      {"type":"In","id":"dev3","x":112,"y":24,"label":""},
      {"type":"In","id":"dev4","x":112,"y":72,"label":""},
      {"type":"Out","id":"dev5","x":256,"y":48,"label":""},
      {"type":"LED","id":"dev6","x":304,"y":48,"label":"LED"},
      {"type":"OR","id":"dev7","x":160,"y":24,"label":"OR"},
      {"type":"NAND","id":"dev8","x":160,"y":72,"label":"NAND"},
      {"type":"AND","id":"dev9","x":208,"y":48,"label":"AND"}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev1.out0"},
      {"from":"dev2.in0","to":"dev1.out0"},
      {"from":"dev3.in0","to":"dev0.out0"},
      {"from":"dev4.in0","to":"dev2.out0"},
      {"from":"dev5.in0","to":"dev9.out0"},
      {"from":"dev6.in0","to":"dev5.out0"},
      {"from":"dev7.in0","to":"dev3.out0"},
      {"from":"dev7.in1","to":"dev4.out0"},
      {"from":"dev8.in0","to":"dev3.out0"},
      {"from":"dev8.in1","to":"dev4.out0"},
      {"from":"dev9.in0","to":"dev7.out0"},
      {"from":"dev9.in1","to":"dev8.out0"}
    ],
  },

  // Multiplexor
  {
    name: 'Mux',
    width: 600,
    height: 200,
    "devices":[
      {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"a","state":{"on":true}},
      {"type":"In","id":"dev1","x":112,"y":24,"label":""},
      {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"b","state":{"on":false}},
      {"type":"In","id":"dev3","x":112,"y":72,"label":""},
      {"type":"Toggle","id":"dev4","x":64,"y":120,"label":"sel","state":{"on":false}},
      {"type":"In","id":"dev5","x":112,"y":120,"label":""},
      {"type":"DC","id":"dev6","x":16,"y":48,"label":"DC"},
      {"type":"Joint","id":"dev7","x":152,"y":128,"label":"Joint","state":{"direction":0}},
      {"type":"NOT","id":"dev8","x":184,"y":40,"label":"NOT"},
      {"type":"AND","id":"dev9","x":232,"y":24,"label":"AND"},
      {"type":"AND","id":"dev10","x":232,"y":72,"label":"AND"},
      {"type":"OR","id":"dev11","x":280,"y":48,"label":"OR"},
      {"type":"Out","id":"dev12","x":328,"y":48,"label":""},
      {"type":"LED","id":"dev13","x":376,"y":48,"label":"LED"}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev6.out0"},
      {"from":"dev1.in0","to":"dev0.out0"},
      {"from":"dev2.in0","to":"dev6.out0"},
      {"from":"dev3.in0","to":"dev2.out0"},
      {"from":"dev4.in0","to":"dev6.out0"},
      {"from":"dev5.in0","to":"dev4.out0"},
      {"from":"dev7.in0","to":"dev5.out0"},
      {"from":"dev8.in0","to":"dev7.out0"},
      {"from":"dev9.in0","to":"dev1.out0"},
      {"from":"dev9.in1","to":"dev8.out0"},
      {"from":"dev10.in0","to":"dev3.out0"},
      {"from":"dev10.in1","to":"dev7.out0"},
      {"from":"dev11.in0","to":"dev9.out0"},
      {"from":"dev11.in1","to":"dev10.out0"},
      {"from":"dev12.in0","to":"dev11.out0"},
      {"from":"dev13.in0","to":"dev12.out0"}
    ],
  },

  // Demultiplexor
  {
    name: 'DMux',
    width: 600,
    height: 150,
    "devices":[
      {"type":"In","id":"dev0","x":112,"y":24,"label":""},
      {"type":"DC","id":"dev1","x":16,"y":48,"label":"DC"},
      {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"sel","state":{"on":false}},
      {"type":"In","id":"dev3","x":112,"y":72,"label":""},
      {"type":"Toggle","id":"dev4","x":64,"y":24,"label":"in","state":{"on":true}},
      {"type":"AND","id":"dev5","x":208,"y":24,"label":"AND"},
      {"type":"AND","id":"dev6","x":208,"y":72,"label":"AND"},
      {"type":"Out","id":"dev7","x":256,"y":24,"label":""},
      {"type":"LED","id":"dev8","x":304,"y":24,"label":"LED"},
      {"type":"Out","id":"dev9","x":256,"y":72,"label":""},
      {"type":"LED","id":"dev10","x":304,"y":72,"label":"LED"},
      {"type":"NOT","id":"dev11","x":160,"y":48,"label":"NOT"}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev4.out0"},
      {"from":"dev2.in0","to":"dev1.out0"},
      {"from":"dev3.in0","to":"dev2.out0"},
      {"from":"dev4.in0","to":"dev1.out0"},
      {"from":"dev5.in0","to":"dev0.out0"},
      {"from":"dev5.in1","to":"dev11.out0"},
      {"from":"dev6.in0","to":"dev0.out0"},
      {"from":"dev6.in1","to":"dev3.out0"},
      {"from":"dev7.in0","to":"dev5.out0"},
      {"from":"dev8.in0","to":"dev7.out0"},
      {"from":"dev9.in0","to":"dev6.out0"},
      {"from":"dev10.in0","to":"dev9.out0"},
      {"from":"dev11.in0","to":"dev3.out0"}
    ],
  },

  // Not8
  {
    name: 'Not8',
    width: 600,
    height: 300,
    noRender:true,
    // Custom draw
    chipWidth: 2,
    draw: drawNOT,
    "devices":[
      {"type":"NOT","id":"dev0","x":120,"y":24,"label":""},
      {"type":"NOT","id":"dev1","x":128,"y":48,"label":""},
      {"type":"NOT","id":"dev2","x":120,"y":72,"label":""},
      {"type":"NOT","id":"dev3","x":128,"y":96,"label":""},
      {"type":"NOT","id":"dev4","x":120,"y":120,"label":""},
      {"type":"NOT","id":"dev5","x":128,"y":144,"label":""},
      {"type":"NOT","id":"dev6","x":120,"y":168,"label":""},
      {"type":"NOT","id":"dev7","x":128,"y":192,"label":""},
      {"type":"BusIn","id":"dev8","x":64,"y":88,"label":"BusIn"},
      {"type":"BusOut","id":"dev9","x":192,"y":88,"label":"BusOut"},
      {"type":"In","id":"dev10","x":8,"y":104,"label":""},
      {"type":"Out","id":"dev11","x":240,"y":104,"label":""}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev8.out0"},
      {"from":"dev1.in0","to":"dev8.out1"},
      {"from":"dev2.in0","to":"dev8.out2"},
      {"from":"dev3.in0","to":"dev8.out3"},
      {"from":"dev4.in0","to":"dev8.out4"},
      {"from":"dev5.in0","to":"dev8.out5"},
      {"from":"dev6.in0","to":"dev8.out6"},
      {"from":"dev7.in0","to":"dev8.out7"},
      {"from":"dev8.in0","to":"dev10.out0"},
      {"from":"dev9.in0","to":"dev0.out0"},
      {"from":"dev9.in1","to":"dev1.out0"},
      {"from":"dev9.in2","to":"dev2.out0"},
      {"from":"dev9.in3","to":"dev3.out0"},
      {"from":"dev9.in4","to":"dev4.out0"},
      {"from":"dev9.in5","to":"dev5.out0"},
      {"from":"dev9.in6","to":"dev6.out0"},
      {"from":"dev9.in7","to":"dev7.out0"},
      {"from":"dev11.in0","to":"dev9.out0"}
    ],
  },

  // And8
  {
    name: 'And8',
    width: 600,
    height: 300,
    noRender:true,
    // Custom draw
    chipWidth: 2,
    draw: drawAND,
    "devices":[
      {"type":"AND","id":"dev0","x":152,"y":16,"label":""},
      {"type":"AND","id":"dev1","x":152,"y":48,"label":""},
      {"type":"AND","id":"dev2","x":152,"y":80,"label":""},
      {"type":"AND","id":"dev3","x":152,"y":112,"label":""},
      {"type":"AND","id":"dev4","x":152,"y":144,"label":""},
      {"type":"AND","id":"dev5","x":152,"y":176,"label":""},
      {"type":"AND","id":"dev6","x":152,"y":208,"label":""},
      {"type":"AND","id":"dev7","x":152,"y":240,"label":""},
      {"type":"BusIn","id":"dev8","x":80,"y":64,"label":"a0-7"},
      {"type":"BusIn","id":"dev9","x":80,"y":160,"label":"b0-7"},
      {"type":"In","id":"dev10","x":24,"y":80,"label":""},
      {"type":"BusOut","id":"dev11","x":216,"y":112,"label":"BusOut"},
      {"type":"In","id":"dev12","x":24,"y":184,"label":"","inPort":{"fill":"#cf0"}},
      {"type":"Out","id":"dev13","x":272,"y":128,"label":""}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev8.out0"},
      {"from":"dev0.in1","to":"dev9.out0"},
      {"from":"dev1.in0","to":"dev8.out1"},
      {"from":"dev1.in1","to":"dev9.out1"},
      {"from":"dev2.in0","to":"dev8.out2"},
      {"from":"dev2.in1","to":"dev9.out2"},
      {"from":"dev3.in0","to":"dev8.out3"},
      {"from":"dev3.in1","to":"dev9.out3"},
      {"from":"dev4.in0","to":"dev8.out4"},
      {"from":"dev4.in1","to":"dev9.out4"},
      {"from":"dev5.in0","to":"dev8.out5"},
      {"from":"dev5.in1","to":"dev9.out5"},
      {"from":"dev6.in0","to":"dev8.out6"},
      {"from":"dev6.in1","to":"dev9.out6"},
      {"from":"dev7.in0","to":"dev8.out7"},
      {"from":"dev7.in1","to":"dev9.out7"},
      {"from":"dev8.in0","to":"dev10.out0"},
      {"from":"dev9.in0","to":"dev12.out0"},
      {"from":"dev11.in0","to":"dev0.out0"},
      {"from":"dev11.in1","to":"dev1.out0"},
      {"from":"dev11.in2","to":"dev2.out0"},
      {"from":"dev11.in3","to":"dev3.out0"},
      {"from":"dev11.in4","to":"dev4.out0"},
      {"from":"dev11.in5","to":"dev5.out0"},
      {"from":"dev11.in6","to":"dev6.out0"},
      {"from":"dev11.in7","to":"dev7.out0"},
      {"from":"dev13.in0","to":"dev11.out0"}
    ],
  },

  // Or8
  {
    name: 'Or8',
    width: 600,
    height: 300,
    noRender:true,
    // Custom draw
    chipWidth: 2,
    draw: drawOR,
    "devices":[
      {"type":"BusIn","id":"dev0","x":80,"y":64,"label":"a0-7"},
      {"type":"BusIn","id":"dev1","x":80,"y":160,"label":"b0-7"},
      {"type":"In","id":"dev2","x":24,"y":80,"label":""},
      {"type":"BusOut","id":"dev3","x":216,"y":112,"label":"BusOut"},
      {"type":"OR","id":"dev4","x":152,"y":8,"label":"OR"},
      {"type":"OR","id":"dev5","x":152,"y":40,"label":"OR"},
      {"type":"OR","id":"dev6","x":152,"y":72,"label":"OR"},
      {"type":"OR","id":"dev7","x":152,"y":104,"label":"OR"},
      {"type":"OR","id":"dev8","x":152,"y":136,"label":"OR"},
      {"type":"OR","id":"dev9","x":152,"y":168,"label":"OR"},
      {"type":"OR","id":"dev10","x":152,"y":200,"label":"OR"},
      {"type":"OR","id":"dev11","x":152,"y":232,"label":"OR"},
      {"type":"Out","id":"dev12","x":272,"y":128,"label":""},
      {"type":"In","id":"dev13","x":24,"y":184,"label":"","inPort":{"fill":"#cf0"}}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev2.out0"},
      {"from":"dev1.in0","to":"dev13.out0"},
      {"from":"dev3.in0","to":"dev4.out0"},
      {"from":"dev3.in1","to":"dev5.out0"},
      {"from":"dev3.in2","to":"dev6.out0"},
      {"from":"dev3.in3","to":"dev7.out0"},
      {"from":"dev3.in4","to":"dev8.out0"},
      {"from":"dev3.in5","to":"dev9.out0"},
      {"from":"dev3.in6","to":"dev10.out0"},
      {"from":"dev3.in7","to":"dev11.out0"},
      {"from":"dev4.in0","to":"dev0.out0"},
      {"from":"dev4.in1","to":"dev1.out0"},
      {"from":"dev5.in0","to":"dev0.out1"},
      {"from":"dev5.in1","to":"dev1.out1"},
      {"from":"dev6.in0","to":"dev0.out2"},
      {"from":"dev6.in1","to":"dev1.out2"},
      {"from":"dev7.in0","to":"dev0.out3"},
      {"from":"dev7.in1","to":"dev1.out3"},
      {"from":"dev8.in0","to":"dev0.out4"},
      {"from":"dev8.in1","to":"dev1.out4"},
      {"from":"dev9.in0","to":"dev0.out5"},
      {"from":"dev9.in1","to":"dev1.out5"},
      {"from":"dev10.in0","to":"dev0.out6"},
      {"from":"dev10.in1","to":"dev1.out6"},
      {"from":"dev11.in0","to":"dev0.out7"},
      {"from":"dev11.in1","to":"dev1.out7"},
      {"from":"dev12.in0","to":"dev3.out0"}
    ],
  },

  // Or8Way
  {
    name: 'Or8Way',
    width: 600,
    height: 200,
    noRender:true,
    // Custom draw
    chipWidth: 2,
    draw: drawOR,
    "devices":[
      {"type":"OR","id":"dev0","x":136,"y":8,"label":"OR"},
      {"type":"OR","id":"dev1","x":136,"y":40,"label":"OR"},
      {"type":"OR","id":"dev2","x":136,"y":72,"label":"OR"},
      {"type":"OR","id":"dev3","x":136,"y":104,"label":"OR"},
      {"type":"OR","id":"dev4","x":184,"y":40,"label":"OR"},
      {"type":"OR","id":"dev5","x":184,"y":72,"label":"OR"},
      {"type":"OR","id":"dev6","x":232,"y":56,"label":"OR"},
      {"type":"BusIn","id":"dev7","x":80,"y":40,"label":"a0-7"},
      {"type":"In","id":"dev8","x":24,"y":56,"label":""},
      {"type":"Out","id":"dev9","x":280,"y":56,"label":""}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev7.out0"},
      {"from":"dev0.in1","to":"dev7.out1"},
      {"from":"dev1.in0","to":"dev7.out2"},
      {"from":"dev1.in1","to":"dev7.out3"},
      {"from":"dev2.in0","to":"dev7.out4"},
      {"from":"dev2.in1","to":"dev7.out5"},
      {"from":"dev3.in0","to":"dev7.out6"},
      {"from":"dev3.in1","to":"dev7.out7"},
      {"from":"dev4.in0","to":"dev0.out0"},
      {"from":"dev4.in1","to":"dev1.out0"},
      {"from":"dev5.in0","to":"dev2.out0"},
      {"from":"dev5.in1","to":"dev3.out0"},
      {"from":"dev6.in0","to":"dev4.out0"},
      {"from":"dev6.in1","to":"dev5.out0"},
      {"from":"dev7.in0","to":"dev8.out0"},
      {"from":"dev9.in0","to":"dev6.out0"}
    ],
  },

  // Mux2Way8
  {
    name: 'Mux2Way8',
    width: 600,
    height: 500,
    noRender:true,
    "devices":[
      {"type":"BusIn","id":"dev0","x":88,"y":144,"label":"BusIn"},
      {"type":"BusIn","id":"dev1","x":88,"y":40,"label":"BusIn"},
      {"type":"BusOut","id":"dev2","x":280,"y":192,"label":"BusOut"},
      {"type":"Out","id":"dev3","x":336,"y":216,"label":""},
      {"type":"In","id":"dev4","x":24,"y":56,"label":""},
      {"type":"In","id":"dev5","x":24,"y":160,"label":""},
      {"type":"Mux","id":"dev6","x":168,"y":32,"label":"Mux"},
      {"type":"Mux","id":"dev7","x":168,"y":80,"label":"Mux"},
      {"type":"Mux","id":"dev8","x":168,"y":128,"label":"Mux"},
      {"type":"Mux","id":"dev9","x":168,"y":176,"label":"Mux"},
      {"type":"Mux","id":"dev10","x":168,"y":224,"label":"Mux"},
      {"type":"Mux","id":"dev11","x":168,"y":272,"label":"Mux"},
      {"type":"Mux","id":"dev12","x":168,"y":320,"label":"Mux"},
      {"type":"Mux","id":"dev13","x":168,"y":368,"label":"Mux"},
      {"type":"In","id":"dev14","x":32,"y":384,"label":"sel","inPort":{"fill":"#fcf"}}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev5.out0"},
      {"from":"dev1.in0","to":"dev4.out0"},
      {"from":"dev2.in0","to":"dev6.out0"},
      {"from":"dev2.in1","to":"dev7.out0"},
      {"from":"dev2.in2","to":"dev8.out0"},
      {"from":"dev2.in3","to":"dev9.out0"},
      {"from":"dev2.in4","to":"dev10.out0"},
      {"from":"dev2.in5","to":"dev11.out0"},
      {"from":"dev2.in6","to":"dev12.out0"},
      {"from":"dev2.in7","to":"dev13.out0"},
      {"from":"dev3.in0","to":"dev2.out0"},
      {"from":"dev6.in0","to":"dev1.out0"},
      {"from":"dev6.in1","to":"dev0.out0"},
      {"from":"dev6.in2","to":"dev14.out0"},
      {"from":"dev7.in0","to":"dev1.out1"},
      {"from":"dev7.in1","to":"dev0.out1"},
      {"from":"dev7.in2","to":"dev14.out0"},
      {"from":"dev8.in0","to":"dev1.out2"},
      {"from":"dev8.in1","to":"dev0.out2"},
      {"from":"dev8.in2","to":"dev14.out0"},
      {"from":"dev9.in0","to":"dev1.out3"},
      {"from":"dev9.in1","to":"dev0.out3"},
      {"from":"dev9.in2","to":"dev14.out0"},
      {"from":"dev10.in0","to":"dev1.out4"},
      {"from":"dev10.in1","to":"dev0.out4"},
      {"from":"dev10.in2","to":"dev14.out0"},
      {"from":"dev11.in0","to":"dev1.out5"},
      {"from":"dev11.in1","to":"dev0.out5"},
      {"from":"dev11.in2","to":"dev14.out0"},
      {"from":"dev12.in0","to":"dev1.out6"},
      {"from":"dev12.in1","to":"dev0.out6"},
      {"from":"dev12.in2","to":"dev14.out0"},
      {"from":"dev13.in0","to":"dev1.out7"},
      {"from":"dev13.in1","to":"dev0.out7"},
      {"from":"dev13.in2","to":"dev14.out0"}
    ],
  },

  // HalfAdder
  {
    name: 'HalfAdder',
    width: 600,
    height: 200,
    "devices":[
      {"type":"In","id":"dev0","x":112,"y":24,"label":"a"},
      {"type":"LED","id":"dev1","x":256,"y":24,"label":"LED"},
      {"type":"Toggle","id":"dev2","x":64,"y":24,"label":"Toggle","state":{"on":false}},
      {"type":"Toggle","id":"dev3","x":64,"y":72,"label":"Toggle","state":{"on":false}},
      {"type":"DC","id":"dev4","x":16,"y":48,"label":"DC"},
      {"type":"In","id":"dev5","x":112,"y":72,"label":"b"},
      {"type":"LED","id":"dev6","x":256,"y":72,"label":"LED"},
      {"type":"AND","id":"dev7","x":160,"y":72,"label":"AND"},
      {"type":"Out","id":"dev8","x":208,"y":72,"label":"carry"},
      {"type":"Out","id":"dev9","x":208,"y":24,"label":"sum"},
      {"type":"XOR","id":"dev10","x":160,"y":24,"label":"XOR"}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev2.out0"},
      {"from":"dev1.in0","to":"dev9.out0"},
      {"from":"dev2.in0","to":"dev4.out0"},
      {"from":"dev3.in0","to":"dev4.out0"},
      {"from":"dev5.in0","to":"dev3.out0"},
      {"from":"dev6.in0","to":"dev8.out0"},
      {"from":"dev7.in0","to":"dev0.out0"},
      {"from":"dev7.in1","to":"dev5.out0"},
      {"from":"dev8.in0","to":"dev7.out0"},
      {"from":"dev9.in0","to":"dev10.out0"},
      {"from":"dev10.in0","to":"dev0.out0"},
      {"from":"dev10.in1","to":"dev5.out0"}
    ],
  },

  // FullAdder
  {
    name: 'FullAdder',
    width: 600,
    height: 200,
    "devices":[
      {"type":"Toggle","id":"dev0","x":64,"y":72,"label":"Toggle","state":{"on":false}},
      {"type":"DC","id":"dev1","x":16,"y":72,"label":"DC"},
      {"type":"Toggle","id":"dev2","x":64,"y":24,"label":"Toggle","state":{"on":false}},
      {"type":"In","id":"dev3","x":112,"y":72,"label":"a"},
      {"type":"In","id":"dev4","x":112,"y":120,"label":"b"},
      {"type":"In","id":"dev5","x":112,"y":24,"label":"c"},
      {"type":"LED","id":"dev6","x":336,"y":96,"label":"LED"},
      {"type":"OR","id":"dev7","x":240,"y":96,"label":"OR"},
      {"type":"Out","id":"dev8","x":288,"y":96,"label":"carry"},
      {"type":"Out","id":"dev9","x":288,"y":48,"label":"sum"},
      {"type":"LED","id":"dev10","x":336,"y":48,"label":"LED"},
      {"type":"HalfAdder","id":"dev11","x":160,"y":96,"label":"HalfAdder"},
      {"type":"HalfAdder","id":"dev12","x":160,"y":40,"label":"HalfAdder"},
      {"type":"Toggle","id":"dev13","x":64,"y":120,"label":"Toggle","state":{"on":false}}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev1.out0"},
      {"from":"dev2.in0","to":"dev1.out0"},
      {"from":"dev3.in0","to":"dev0.out0"},
      {"from":"dev4.in0","to":"dev13.out0"},
      {"from":"dev5.in0","to":"dev2.out0"},
      {"from":"dev6.in0","to":"dev8.out0"},
      {"from":"dev7.in0","to":"dev12.out1"},
      {"from":"dev7.in1","to":"dev11.out1"},
      {"from":"dev8.in0","to":"dev7.out0"},
      {"from":"dev9.in0","to":"dev12.out0"},
      {"from":"dev10.in0","to":"dev9.out0"},
      {"from":"dev11.in0","to":"dev3.out0"},
      {"from":"dev11.in1","to":"dev4.out0"},
      {"from":"dev12.in0","to":"dev5.out0"},
      {"from":"dev12.in1","to":"dev11.out0"},
      {"from":"dev13.in0","to":"dev1.out0"}
    ],
  },

  // Add8
  {
    name: 'Add8',
    width: 600,
    height: 450,
    noRender:true,
    "devices":[
      {"type":"FullAdder","id":"dev0","x":160,"y":24,"label":"FullAdder"},
      {"type":"FullAdder","id":"dev1","x":160,"y":72,"label":"FullAdder"},
      {"type":"FullAdder","id":"dev2","x":160,"y":120,"label":"FullAdder"},
      {"type":"FullAdder","id":"dev3","x":160,"y":168,"label":"FullAdder"},
      {"type":"FullAdder","id":"dev4","x":160,"y":216,"label":"FullAdder"},
      {"type":"FullAdder","id":"dev5","x":160,"y":264,"label":"FullAdder"},
      {"type":"FullAdder","id":"dev6","x":160,"y":312,"label":"FullAdder"},
      {"type":"FullAdder","id":"dev7","x":160,"y":360,"label":"FullAdder"},
      {"type":"BusOut","id":"dev8","x":256,"y":176,"label":"BusOut"},
      {"type":"Out","id":"dev9","x":312,"y":200,"label":"sum"},
      {"type":"Out","id":"dev10","x":312,"y":240,"label":"carry"},
      {"type":"In","id":"dev11","x":24,"y":16,"label":"c"},
      {"type":"BusIn","id":"dev12","x":80,"y":232,"label":"BusIn"},
      {"type":"BusIn","id":"dev13","x":80,"y":120,"label":"BusIn"},
      {"type":"In","id":"dev14","x":24,"y":144,"label":"a"},
      {"type":"In","id":"dev15","x":24,"y":248,"label":"b"}
    ],
    "connectors":[
      {"from":"dev0.in0","to":"dev11.out0"},
      {"from":"dev0.in1","to":"dev13.out0"},
      {"from":"dev0.in2","to":"dev12.out0"},
      {"from":"dev1.in0","to":"dev0.out1"},
      {"from":"dev1.in1","to":"dev13.out1"},
      {"from":"dev1.in2","to":"dev12.out1"},
      {"from":"dev2.in0","to":"dev1.out1"},
      {"from":"dev2.in1","to":"dev13.out2"},
      {"from":"dev2.in2","to":"dev12.out2"},
      {"from":"dev3.in0","to":"dev2.out1"},
      {"from":"dev3.in1","to":"dev13.out3"},
      {"from":"dev3.in2","to":"dev12.out3"},
      {"from":"dev4.in0","to":"dev3.out1"},
      {"from":"dev4.in1","to":"dev13.out4"},
      {"from":"dev4.in2","to":"dev12.out4"},
      {"from":"dev5.in0","to":"dev4.out1"},
      {"from":"dev5.in1","to":"dev13.out5"},
      {"from":"dev5.in2","to":"dev12.out5"},
      {"from":"dev6.in0","to":"dev5.out1"},
      {"from":"dev6.in1","to":"dev13.out6"},
      {"from":"dev6.in2","to":"dev12.out6"},
      {"from":"dev7.in0","to":"dev6.out1"},
      {"from":"dev7.in1","to":"dev13.out7"},
      {"from":"dev7.in2","to":"dev12.out7"},
      {"from":"dev8.in0","to":"dev0.out0"},
      {"from":"dev8.in1","to":"dev1.out0"},
      {"from":"dev8.in2","to":"dev2.out0"},
      {"from":"dev8.in3","to":"dev3.out0"},
      {"from":"dev8.in4","to":"dev4.out0"},
      {"from":"dev8.in5","to":"dev5.out0"},
      {"from":"dev8.in6","to":"dev6.out0"},
      {"from":"dev8.in7","to":"dev7.out0"},
      {"from":"dev9.in0","to":"dev8.out0"},
      {"from":"dev10.in0","to":"dev7.out1"},
      {"from":"dev12.in0","to":"dev15.out0"},
      {"from":"dev13.in0","to":"dev14.out0"}
    ],
  },

  // CZero8
  {
    name: 'CZero8',
    width: 600,
    height: 200,
    noRender:true,
    noToolbox: true,
    "devices":[
      {"type":"In","id":"dev0","x":24,"y":80,"label":"zero"},
      {"type":"NOT","id":"dev1","x":64,"y":80,"label":"NOT"},
      {"type":"In","id":"dev2","x":24,"y":24,"label":"xL"},
      {"type":"BusOut","id":"dev3","x":120,"y":56,"label":"BusOut"},
      {"type":"And8","id":"dev4","x":192,"y":32,"label":"And8"},
      {"type":"Out","id":"dev5","x":248,"y":32,"label":"Out"}
    ],
    "connectors":[
      {"from":"dev1.in0","to":"dev0.out0"},
      {"from":"dev3.in0","to":"dev1.out0"},
      {"from":"dev3.in1","to":"dev1.out0"},
      {"from":"dev3.in2","to":"dev1.out0"},
      {"from":"dev3.in3","to":"dev1.out0"},
      {"from":"dev3.in4","to":"dev1.out0"},
      {"from":"dev3.in5","to":"dev1.out0"},
      {"from":"dev3.in6","to":"dev1.out0"},
      {"from":"dev3.in7","to":"dev1.out0"},
      {"from":"dev4.in0","to":"dev2.out0"},
      {"from":"dev4.in1","to":"dev3.out0"},
      {"from":"dev5.in0","to":"dev4.out0"}
    ],
  },

  // CFlip8
  {
    name: 'CFlip8',
    width: 600,
    height: 300,
    noRender:true,
    noToolbox: true,
    "devices":[
      {"type":"In","id":"dev0","x":24,"y":168,"label":"flip"},
      {"type":"NOT","id":"dev1","x":72,"y":136,"label":"NOT"},
      {"type":"BusOut","id":"dev2","x":120,"y":120,"label":"BusOut"},
      {"type":"BusOut","id":"dev3","x":120,"y":208,"label":"BusOut"},
      {"type":"In","id":"dev4","x":24,"y":24,"label":"x"},
      {"type":"And8","id":"dev5","x":184,"y":32,"label":"And8"},
      {"type":"And8","id":"dev6","x":184,"y":112,"label":"And8"},
      {"type":"Not8","id":"dev7","x":120,"y":56,"label":"Not8"},
      {"type":"Or8","id":"dev8","x":240,"y":72,"label":"Or8"},
      {"type":"Out","id":"dev9","x":296,"y":72,"label":"Out"}
    ],
    "connectors":[
      {"from":"dev1.in0","to":"dev0.out0"},
      {"from":"dev2.in0","to":"dev1.out0"},
      {"from":"dev2.in1","to":"dev1.out0"},
      {"from":"dev2.in2","to":"dev1.out0"},
      {"from":"dev2.in3","to":"dev1.out0"},
      {"from":"dev2.in4","to":"dev1.out0"},
      {"from":"dev2.in5","to":"dev1.out0"},
      {"from":"dev2.in6","to":"dev1.out0"},
      {"from":"dev2.in7","to":"dev1.out0"},
      {"from":"dev3.in0","to":"dev0.out0"},
      {"from":"dev3.in1","to":"dev0.out0"},
      {"from":"dev3.in2","to":"dev0.out0"},
      {"from":"dev3.in3","to":"dev0.out0"},
      {"from":"dev3.in4","to":"dev0.out0"},
      {"from":"dev3.in5","to":"dev0.out0"},
      {"from":"dev3.in6","to":"dev0.out0"},
      {"from":"dev3.in7","to":"dev0.out0"},
      {"from":"dev5.in0","to":"dev4.out0"},
      {"from":"dev5.in1","to":"dev2.out0"},
      {"from":"dev6.in0","to":"dev7.out0"},
      {"from":"dev6.in1","to":"dev3.out0"},
      {"from":"dev7.in0","to":"dev4.out0"},
      {"from":"dev8.in0","to":"dev5.out0"},
      {"from":"dev8.in1","to":"dev6.out0"},
      {"from":"dev9.in0","to":"dev8.out0"}
    ],
  },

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


window.addEventListener('load', () => {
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

  const parent = document.querySelector('.simcir-placeholder')
  if (parent) {
    const div = document.createElement('div')
    div.classList.add('simcir')
    parent.appendChild(div)
    simcir.setupSimcir([div], AluTestCircuit)
  }
})
