import './nandonly'

export type DeviceRef = {
  type: string
  id: string
  x: number
  y: number
  label: string
  state?: object
  inPort?: object

  // Other settings.
  [key: string]: any
}
export type Connector = {
  from: string
  to: string
}
export type ToolboxElem = {type: string}
export type Device = {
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

export function drawNOT(g: any, x: number, y: number, width: number, height: number) {
  g.moveTo(x - 1, y)
  g.lineTo(x - 1 + width - 2, y + height / 2)
  g.lineTo(x - 1, y + height)
  g.lineTo(x - 1, y)
  g.closePath(true)

  g.drawCircle(x + width - 1, y + height / 2, 2)
}

export function drawAND(g: any, x: number, y: number, width: number, height: number) {
  g.moveTo(x, y)
  g.curveTo(x + width, y, x + width, y + height / 2)
  g.curveTo(x + width, y + height, x, y + height)
  g.lineTo(x, y)
  g.closePath(true)
}

export function drawOR(g: any, x: number, y: number, width: number, height: number) {
  const depth = width * 0.2
  g.moveTo(x, y)
  g.curveTo(x + width - depth, y, x + width, y + height / 2)
  g.curveTo(x + width - depth, y + height, x, y + height)
  g.curveTo(x + depth, y + height, x + depth, y + height / 2)
  g.curveTo(x + depth, y, x, y)
  g.closePath(true)
}

export function drawXOR(g: any, x: number, y: number, width: number, height: number) {
  drawOR(g, x + 3, y, width - 3, height)
  const depth = (width - 3) * 0.2
  g.moveTo(x, y + height)
  g.curveTo(x + depth, y + height, x + depth, y + height / 2)
  g.curveTo(x + depth, y, x, y)
  g.closePath()
}

export function drawNOR(g: any, x: number, y: number, width: number, height: number) {
  drawOR(g, x - 1, y, width, height)
  g.drawCircle(x + width, y + height / 2, 2)
}

// Split: 16 -> 8x2
export const SplitWord: Device = {
  name: 'SplitWord',
  height: 200,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":32,"y":72,"label":"in"},
    {"type":"BusIn","numOutputs":16,"label":"BusIn16","id":"dev1","x":88,"y":24},
    {"type":"BusOut","id":"dev2","x":136,"y":24,"label":"BusOut"},
    {"type":"BusOut","id":"dev3","x":136,"y":88,"label":"BusOut"},
    {"type":"Out","id":"dev4","x":208,"y":48,"label":"l"},
    {"type":"Out","id":"dev5","x":208,"y":104,"label":"h"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev2.in1","to":"dev1.out1"},
    {"from":"dev2.in2","to":"dev1.out2"},
    {"from":"dev2.in3","to":"dev1.out3"},
    {"from":"dev2.in4","to":"dev1.out4"},
    {"from":"dev2.in5","to":"dev1.out5"},
    {"from":"dev2.in6","to":"dev1.out6"},
    {"from":"dev2.in7","to":"dev1.out7"},
    {"from":"dev3.in0","to":"dev1.out8"},
    {"from":"dev3.in1","to":"dev1.out9"},
    {"from":"dev3.in2","to":"dev1.out10"},
    {"from":"dev3.in3","to":"dev1.out11"},
    {"from":"dev3.in4","to":"dev1.out12"},
    {"from":"dev3.in5","to":"dev1.out13"},
    {"from":"dev3.in6","to":"dev1.out14"},
    {"from":"dev3.in7","to":"dev1.out15"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev3.out0"}
  ]
}

// Join: 8x2 -> 16
export const JoinByte: Device = {
  name: 'JoinByte',
  height:200,
  noRender: true,
  "devices":[
    {"type":"BusOut","numInputs":16,"label":"BusOut16","id":"dev0","x":136,"y":24},
    {"type":"BusIn","id":"dev1","x":88,"y":24,"label":"BusIn"},
    {"type":"BusIn","id":"dev2","x":88,"y":88,"label":"BusIn"},
    {"type":"Out","id":"dev3","x":208,"y":80,"label":"Out"},
    {"type":"In","id":"dev4","x":32,"y":48,"label":"inL"},
    {"type":"In","id":"dev5","x":32,"y":104,"label":"InH"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev1.out0"},
    {"from":"dev0.in1","to":"dev1.out1"},
    {"from":"dev0.in2","to":"dev1.out2"},
    {"from":"dev0.in3","to":"dev1.out3"},
    {"from":"dev0.in4","to":"dev1.out4"},
    {"from":"dev0.in5","to":"dev1.out5"},
    {"from":"dev0.in6","to":"dev1.out6"},
    {"from":"dev0.in7","to":"dev1.out7"},
    {"from":"dev0.in8","to":"dev2.out0"},
    {"from":"dev0.in9","to":"dev2.out1"},
    {"from":"dev0.in10","to":"dev2.out2"},
    {"from":"dev0.in11","to":"dev2.out3"},
    {"from":"dev0.in12","to":"dev2.out4"},
    {"from":"dev0.in13","to":"dev2.out5"},
    {"from":"dev0.in14","to":"dev2.out6"},
    {"from":"dev0.in15","to":"dev2.out7"},
    {"from":"dev1.in0","to":"dev4.out0"},
    {"from":"dev2.in0","to":"dev5.out0"},
    {"from":"dev3.in0","to":"dev0.out0"}
  ]
}

// NOT
export const NotDevice: Device = {
  name: 'NOT',
  noRender: true,
  // Custom draw
  chipWidth: 2,
  draw: drawNOT,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev1","x":112,"y":24,"label":""},
    {"type":"NAND","id":"dev2","x":160,"y":24,"label":"NAND"},
    {"type":"Out","id":"dev3","x":208,"y":24,"label":""},
    {"type":"LED","id":"dev4","x":256,"y":24,"label":"LED"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev2.in1","to":"dev1.out0"},
    {"from":"dev3.in0","to":"dev2.out0"},
    {"from":"dev4.in0","to":"dev3.out0"}
  ]
}

// AND
export const AndDevice: Device = {
  name: 'AND',
  noRender: true,
  // Custom draw
  chipWidth: 2,
  draw: drawAND,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
    {"type":"NAND","id":"dev1","x":160,"y":48,"label":"NAND"},
    {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev3","x":112,"y":24,"label":""},
    {"type":"In","id":"dev4","x":112,"y":72,"label":""},
    {"type":"NOT","id":"dev5","x":208,"y":48,"label":"NOT"},
    {"type":"LED","id":"dev6","x":304,"y":48,"label":"LED"},
    {"type":"Out","id":"dev7","x":256,"y":48,"label":""}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev3.out0"},
    {"from":"dev1.in1","to":"dev4.out0"},
    {"from":"dev3.in0","to":"dev0.out0"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev1.out0"},
    {"from":"dev6.in0","to":"dev7.out0"},
    {"from":"dev7.in0","to":"dev5.out0"}
  ]
}

// OR
export const OrDevice: Device = {
  name: 'OR',
  noRender: true,
  // Custom draw
  chipWidth: 2,
  draw: drawOR,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev1","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev2","x":112,"y":24,"label":""},
    {"type":"In","id":"dev3","x":112,"y":72,"label":""},
    {"type":"LED","id":"dev4","x":304,"y":48,"label":"LED"},
    {"type":"Out","id":"dev5","x":256,"y":48,"label":""},
    {"type":"NAND","id":"dev6","x":208,"y":48,"label":"NAND"},
    {"type":"NOT","id":"dev7","x":160,"y":24,"label":"NOT"},
    {"type":"NOT","id":"dev8","x":160,"y":72,"label":"NOT"}
  ],
  "connectors":[
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev1.out0"},
    {"from":"dev4.in0","to":"dev5.out0"},
    {"from":"dev5.in0","to":"dev6.out0"},
    {"from":"dev6.in0","to":"dev7.out0"},
    {"from":"dev6.in1","to":"dev8.out0"},
    {"from":"dev7.in0","to":"dev2.out0"},
    {"from":"dev8.in0","to":"dev3.out0"}
  ]
}

// XOR
export const XorDevice: Device = {
  name: 'XOR',
  noRender: true,
  // Custom draw
  chipWidth: 2,
  draw: drawXOR,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev1","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev2","x":112,"y":24,"label":""},
    {"type":"In","id":"dev3","x":112,"y":72,"label":""},
    {"type":"Out","id":"dev4","x":256,"y":48,"label":""},
    {"type":"LED","id":"dev5","x":304,"y":48,"label":"LED"},
    {"type":"OR","id":"dev6","x":160,"y":24,"label":"OR"},
    {"type":"NAND","id":"dev7","x":160,"y":72,"label":"NAND"},
    {"type":"AND","id":"dev8","x":208,"y":48,"label":"AND"}
  ],
  "connectors":[
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev1.out0"},
    {"from":"dev4.in0","to":"dev8.out0"},
    {"from":"dev5.in0","to":"dev4.out0"},
    {"from":"dev6.in0","to":"dev2.out0"},
    {"from":"dev6.in1","to":"dev3.out0"},
    {"from":"dev7.in0","to":"dev2.out0"},
    {"from":"dev7.in1","to":"dev3.out0"},
    {"from":"dev8.in0","to":"dev6.out0"},
    {"from":"dev8.in1","to":"dev7.out0"}
  ]
}

// NOR
export const NorDevice: Device = {
  name: 'NOR',
  width: 600,
  height: 150,
  noRender: true,
  //noToolbox: true,
  // Custom draw
  chipWidth: 2,
  draw: drawNOR,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev1","x":112,"y":24,"label":""},
    {"type":"In","id":"dev2","x":112,"y":72,"label":""},
    {"type":"Out","id":"dev3","x":256,"y":48,"label":""},
    {"type":"LED","id":"dev4","x":304,"y":48,"label":"LED"},
    {"type":"OR","id":"dev5","x":160,"y":48,"label":"OR"},
    {"type":"NOT","id":"dev6","x":208,"y":48,"label":"NOT"},
    {"type":"Toggle","id":"dev7","x":64,"y":24,"label":"Toggle","state":{"on":false}}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev7.out0"},
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev6.out0"},
    {"from":"dev4.in0","to":"dev3.out0"},
    {"from":"dev5.in0","to":"dev1.out0"},
    {"from":"dev5.in1","to":"dev2.out0"},
    {"from":"dev6.in0","to":"dev5.out0"}
  ]
}

// Multiplexor
export const MuxDevice: Device = {
  name: 'Mux',
  height: 200,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":true}},
    {"type":"In","id":"dev1","x":112,"y":24,"label":"a"},
    {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev3","x":112,"y":72,"label":"b"},
    {"type":"Toggle","id":"dev4","x":64,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev5","x":112,"y":120,"label":"sel"},
    {"type":"NOT","id":"dev6","x":184,"y":40,"label":"NOT"},
    {"type":"AND","id":"dev7","x":232,"y":24,"label":"AND"},
    {"type":"AND","id":"dev8","x":232,"y":72,"label":"AND"},
    {"type":"OR","id":"dev9","x":280,"y":48,"label":"OR"},
    {"type":"Out","id":"dev10","x":328,"y":48,"label":""},
    {"type":"LED","id":"dev11","x":376,"y":48,"label":"LED"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev4.out0"},
    {"from":"dev6.in0","to":"dev5.out0"},
    {"from":"dev7.in0","to":"dev1.out0"},
    {"from":"dev7.in1","to":"dev6.out0"},
    {"from":"dev8.in0","to":"dev3.out0"},
    {"from":"dev8.in1","to":"dev5.out0"},
    {"from":"dev9.in0","to":"dev7.out0"},
    {"from":"dev9.in1","to":"dev8.out0"},
    {"from":"dev10.in0","to":"dev9.out0"},
    {"from":"dev11.in0","to":"dev10.out0"}
  ]
}

// Demultiplexor
export const DMuxDevice: Device = {
  name: 'DMux',
  "devices":[
    {"type":"AND","id":"dev0","x":208,"y":24,"label":"AND"},
    {"type":"AND","id":"dev1","x":208,"y":72,"label":"AND"},
    {"type":"Out","id":"dev2","x":256,"y":24,"label":"a"},
    {"type":"LED","id":"dev3","x":304,"y":24,"label":"LED"},
    {"type":"Out","id":"dev4","x":256,"y":72,"label":"b"},
    {"type":"LED","id":"dev5","x":304,"y":72,"label":"LED"},
    {"type":"NOT","id":"dev6","x":160,"y":48,"label":"NOT"},
    {"type":"Toggle","id":"dev7","x":64,"y":24,"label":"Toggle","state":{"on":true}},
    {"type":"In","id":"dev8","x":112,"y":24,"label":"in"},
    {"type":"Toggle","id":"dev9","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev10","x":112,"y":72,"label":"sel"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev8.out0"},
    {"from":"dev0.in1","to":"dev6.out0"},
    {"from":"dev1.in0","to":"dev8.out0"},
    {"from":"dev1.in1","to":"dev10.out0"},
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev2.out0"},
    {"from":"dev4.in0","to":"dev1.out0"},
    {"from":"dev5.in0","to":"dev4.out0"},
    {"from":"dev6.in0","to":"dev10.out0"},
    {"from":"dev8.in0","to":"dev7.out0"},
    {"from":"dev10.in0","to":"dev9.out0"}
  ]
}

// Not8
export const Not8Device: Device = {
  name: 'Not8',
  height: 250,
  noRender: true,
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
}

// And8
export const And8Device: Device = {
  name: 'And8',
  height: 300,
  noRender: true,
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
}

// Or8
export const Or8Device: Device = {
  name: 'Or8',
  height: 300,
  noRender: true,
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
}

// Not16
export const Not16Device: Device = {
  name: 'Not16',
  height: 150,
  noRender: true,
  // Custom draw
  chipWidth: 2,
  draw: drawNOT,
  "devices":[
    {"type":"In","id":"dev0","x":8,"y":40,"label":""},
    {"type":"SplitWord","id":"dev1","x":80,"y":40,"label":"SplitWord"},
    {"type":"Not8","id":"dev2","x":192,"y":16,"label":"Not8"},
    {"type":"Not8","id":"dev3","x":192,"y":64,"label":"Not8"},
    {"type":"JoinByte","id":"dev4","x":264,"y":40,"label":"JoinByte"},
    {"type":"Out","id":"dev5","x":368,"y":40,"label":""}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev3.in0","to":"dev1.out1"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev4.in1","to":"dev3.out0"},
    {"from":"dev5.in0","to":"dev4.out0"}
  ]
}

// And16
export const And16Device: Device = {
  name: 'And16',
  height: 200,
  noRender: true,
  // Custom draw
  chipWidth: 2,
  draw: drawAND,
  "devices":[
    {"type":"JoinByte","id":"dev0","x":264,"y":64,"label":"JoinByte"},
    {"type":"Out","id":"dev1","x":368,"y":64,"label":""},
    {"type":"And8","id":"dev2","x":192,"y":24,"label":"And8"},
    {"type":"And8","id":"dev3","x":192,"y":96,"label":"And8"},
    {"type":"SplitWord","id":"dev4","x":80,"y":40,"label":"SplitWord"},
    {"type":"SplitWord","id":"dev5","x":80,"y":88,"label":"SplitWord"},
    {"type":"In","id":"dev6","x":8,"y":40,"label":""},
    {"type":"In","id":"dev7","x":8,"y":88,"label":""}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev2.out0"},
    {"from":"dev0.in1","to":"dev3.out0"},
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev4.out0"},
    {"from":"dev2.in1","to":"dev5.out0"},
    {"from":"dev3.in0","to":"dev4.out1"},
    {"from":"dev3.in1","to":"dev5.out1"},
    {"from":"dev4.in0","to":"dev6.out0"},
    {"from":"dev5.in0","to":"dev7.out0"}
  ]
}

// Or16
export const Or16Device: Device = {
  name: 'Or16',
  height: 200,
  noRender: true,
  // Custom draw
  chipWidth: 2,
  draw: drawOR,
  "devices":[
    {"type":"JoinByte","id":"dev0","x":264,"y":64,"label":"JoinByte"},
    {"type":"Out","id":"dev1","x":368,"y":64,"label":""},
    {"type":"Or8","id":"dev2","x":192,"y":24,"label":"Or8"},
    {"type":"Or8","id":"dev3","x":192,"y":96,"label":"Or8"},
    {"type":"SplitWord","id":"dev4","x":80,"y":40,"label":"SplitWord"},
    {"type":"SplitWord","id":"dev5","x":80,"y":88,"label":"SplitWord"},
    {"type":"In","id":"dev6","x":8,"y":40,"label":""},
    {"type":"In","id":"dev7","x":8,"y":88,"label":""}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev2.out0"},
    {"from":"dev0.in1","to":"dev3.out0"},
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev4.out0"},
    {"from":"dev2.in1","to":"dev5.out0"},
    {"from":"dev3.in0","to":"dev4.out1"},
    {"from":"dev3.in1","to":"dev5.out1"},
    {"from":"dev4.in0","to":"dev6.out0"},
    {"from":"dev5.in0","to":"dev7.out0"}
  ]
}

// Or8Way
export const Or8WayDevice: Device = {
  name: 'Or8Way',
  height: 200,
  noRender: true,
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
    {"type":"BusIn","id":"dev7","x":80,"y":40,"label":"BusIn"},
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
}

// Or16Way
export const Or16WayDevice: Device = {
  name: 'Or16Way',
  noRender: true,
  // Custom draw
  chipWidth: 2,
  draw: drawOR,
  "devices":[
    {"type":"In","id":"dev0","x":32,"y":48,"label":""},
    {"type":"SplitWord","id":"dev1","x":104,"y":48,"label":"SplitWord"},
    {"type":"Or8Way","id":"dev2","x":216,"y":24,"label":"Or8Way"},
    {"type":"Or8Way","id":"dev3","x":216,"y":72,"label":"Or8Way"},
    {"type":"OR","id":"dev4","x":272,"y":48,"label":"OR"},
    {"type":"Out","id":"dev5","x":328,"y":48,"label":""}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev3.in0","to":"dev1.out1"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev4.in1","to":"dev3.out0"},
    {"from":"dev5.in0","to":"dev4.out0"}
  ]
}

// Mux2Way8
export const Mux2Way8Device = {
  name: 'Mux2Way8',
  height: 500,
  noRender: true,
  "devices":[
    {"type":"BusIn","id":"dev0","x":160,"y":144,"label":"BusIn"},
    {"type":"BusIn","id":"dev1","x":160,"y":40,"label":"BusIn"},
    {"type":"BusOut","id":"dev2","x":352,"y":192,"label":"BusOut"},
    {"type":"Out","id":"dev3","x":408,"y":216,"label":""},
    {"type":"In","id":"dev4","x":96,"y":56,"label":"a"},
    {"type":"In","id":"dev5","x":96,"y":160,"label":"b"},
    {"type":"Mux","id":"dev6","x":240,"y":32,"label":"Mux"},
    {"type":"Mux","id":"dev7","x":240,"y":80,"label":"Mux"},
    {"type":"Mux","id":"dev8","x":240,"y":128,"label":"Mux"},
    {"type":"Mux","id":"dev9","x":240,"y":176,"label":"Mux"},
    {"type":"Mux","id":"dev10","x":240,"y":224,"label":"Mux"},
    {"type":"Mux","id":"dev11","x":240,"y":272,"label":"Mux"},
    {"type":"Mux","id":"dev12","x":240,"y":320,"label":"Mux"},
    {"type":"Mux","id":"dev13","x":240,"y":368,"label":"Mux"},
    {"type":"In","id":"dev14","x":104,"y":384,"label":"sel","inPort":{"fill":"#fcf"}}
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
  ]
}

// Mux2Way16
export const Mux2Way16Device: Device = {
  name: 'Mux2Way16',
  height: 300,
  noRender: true,
  "devices":[
    {"type":"Mux2Way8","id":"dev0","x":216,"y":40,"label":"Mux2Way8"},
    {"type":"Mux2Way8","id":"dev1","x":216,"y":104,"label":"Mux2Way8"},
    {"type":"In","id":"dev2","x":40,"y":96,"label":"b"},
    {"type":"SplitWord","id":"dev3","x":104,"y":32,"label":"SplitWord"},
    {"type":"SplitWord","id":"dev4","x":104,"y":96,"label":"SplitWord"},
    {"type":"In","id":"dev5","x":40,"y":32,"label":"a"},
    {"type":"JoinByte","id":"dev6","x":320,"y":80,"label":"JoinByte"},
    {"type":"Out","id":"dev7","x":424,"y":80,"label":""},
    {"type":"In","id":"dev8","x":40,"y":160,"label":"sel","inPort":{"fill":"#fcf"}}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev3.out0"},
    {"from":"dev0.in1","to":"dev4.out0"},
    {"from":"dev0.in2","to":"dev8.out0"},
    {"from":"dev1.in0","to":"dev3.out1"},
    {"from":"dev1.in1","to":"dev4.out1"},
    {"from":"dev1.in2","to":"dev8.out0"},
    {"from":"dev3.in0","to":"dev5.out0"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev6.in0","to":"dev0.out0"},
    {"from":"dev6.in1","to":"dev1.out0"},
    {"from":"dev7.in0","to":"dev6.out0"}
  ]
}

// Mux4Way8
export const Mux4Way8Device: Device = {
  name: 'Mux4Way8',
  height: 350,
  halfPitch: true,
  noRender: true,
  "devices":[
    {"type":"Mux2Way8","id":"dev0","x":176,"y":56,"label":"Mux2Way8"},
    {"type":"Mux2Way8","id":"dev1","x":176,"y":120,"label":"Mux2Way8"},
    {"type":"Mux2Way8","id":"dev2","x":272,"y":88,"label":"Mux2Way8"},
    {"type":"Out","id":"dev3","x":360,"y":96,"label":""},
    {"type":"In","id":"dev4","x":104,"y":40,"label":"a"},
    {"type":"In","id":"dev5","x":104,"y":80,"label":"b"},
    {"type":"In","id":"dev6","x":104,"y":120,"label":"c"},
    {"type":"In","id":"dev7","x":104,"y":160,"label":"d"},
    {"type":"In","id":"dev8","x":104,"y":216,"label":"sel0","inPort":{"fill":"#fcf"}},
    {"type":"In","id":"dev9","x":104,"y":256,"label":"sel1","inPort":{"fill":"#fcf"}}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev4.out0"},
    {"from":"dev0.in1","to":"dev5.out0"},
    {"from":"dev0.in2","to":"dev8.out0"},
    {"from":"dev1.in0","to":"dev6.out0"},
    {"from":"dev1.in1","to":"dev7.out0"},
    {"from":"dev1.in2","to":"dev8.out0"},
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev2.in1","to":"dev1.out0"},
    {"from":"dev2.in2","to":"dev9.out0"},
    {"from":"dev3.in0","to":"dev2.out0"}
  ]
}

// Mux4Way16
export const Mux4Way16Device: Device = {
  name: 'Mux4Way16',
  height: 350,
  halfPitch: true,
  noRender: true,
  "devices":[
    {"type":"Mux2Way16","id":"dev0","x":176,"y":56,"label":"Mux2Way16"},
    {"type":"Mux2Way16","id":"dev1","x":176,"y":120,"label":"Mux2Way16"},
    {"type":"Mux2Way16","id":"dev2","x":272,"y":88,"label":"Mux2Way16"},
    {"type":"Out","id":"dev3","x":360,"y":96,"label":""},
    {"type":"In","id":"dev4","x":104,"y":40,"label":"a"},
    {"type":"In","id":"dev5","x":104,"y":80,"label":"b"},
    {"type":"In","id":"dev6","x":104,"y":120,"label":"c"},
    {"type":"In","id":"dev7","x":104,"y":160,"label":"d"},
    {"type":"In","id":"dev8","x":104,"y":216,"label":"sel0","inPort":{"fill":"#fcf"}},
    {"type":"In","id":"dev9","x":104,"y":256,"label":"sel1","inPort":{"fill":"#fcf"}}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev4.out0"},
    {"from":"dev0.in1","to":"dev5.out0"},
    {"from":"dev0.in2","to":"dev8.out0"},
    {"from":"dev1.in0","to":"dev6.out0"},
    {"from":"dev1.in1","to":"dev7.out0"},
    {"from":"dev1.in2","to":"dev8.out0"},
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev2.in1","to":"dev1.out0"},
    {"from":"dev2.in2","to":"dev9.out0"},
    {"from":"dev3.in0","to":"dev2.out0"}
  ]
}

// HalfAdder
export const HalfAdderDevice: Device = {
  name: 'HalfAdder',
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":112,"y":24,"label":"a"},
    {"type":"LED","id":"dev1","x":256,"y":24,"label":"LED"},
    {"type":"Toggle","id":"dev2","x":64,"y":24,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev3","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev4","x":112,"y":72,"label":"b"},
    {"type":"LED","id":"dev5","x":256,"y":72,"label":"LED"},
    {"type":"AND","id":"dev6","x":160,"y":72,"label":"AND"},
    {"type":"Out","id":"dev7","x":208,"y":72,"label":"carry"},
    {"type":"Out","id":"dev8","x":208,"y":24,"label":"sum"},
    {"type":"XOR","id":"dev9","x":160,"y":24,"label":"XOR"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev2.out0"},
    {"from":"dev1.in0","to":"dev8.out0"},
    {"from":"dev4.in0","to":"dev3.out0"},
    {"from":"dev5.in0","to":"dev7.out0"},
    {"from":"dev6.in0","to":"dev0.out0"},
    {"from":"dev6.in1","to":"dev4.out0"},
    {"from":"dev7.in0","to":"dev6.out0"},
    {"from":"dev8.in0","to":"dev9.out0"},
    {"from":"dev9.in0","to":"dev0.out0"},
    {"from":"dev9.in1","to":"dev4.out0"}
  ]
}

// FullAdder
export const FullAdderDevice: Device = {
  name: 'FullAdder',
  height: 200,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev1","x":64,"y":24,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev2","x":112,"y":72,"label":"a"},
    {"type":"In","id":"dev3","x":112,"y":120,"label":"b"},
    {"type":"In","id":"dev4","x":112,"y":24,"label":"c"},
    {"type":"LED","id":"dev5","x":336,"y":96,"label":"LED"},
    {"type":"OR","id":"dev6","x":240,"y":96,"label":"OR"},
    {"type":"Out","id":"dev7","x":288,"y":96,"label":"carry"},
    {"type":"Out","id":"dev8","x":288,"y":40,"label":"sum"},
    {"type":"LED","id":"dev9","x":336,"y":40,"label":"LED"},
    {"type":"HalfAdder","id":"dev10","x":160,"y":96,"label":"HalfAdder"},
    {"type":"HalfAdder","id":"dev11","x":160,"y":40,"label":"HalfAdder"},
    {"type":"Toggle","id":"dev12","x":64,"y":120,"label":"Toggle","state":{"on":false}}
  ],
  "connectors":[
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev12.out0"},
    {"from":"dev4.in0","to":"dev1.out0"},
    {"from":"dev5.in0","to":"dev7.out0"},
    {"from":"dev6.in0","to":"dev11.out1"},
    {"from":"dev6.in1","to":"dev10.out1"},
    {"from":"dev7.in0","to":"dev6.out0"},
    {"from":"dev8.in0","to":"dev11.out0"},
    {"from":"dev9.in0","to":"dev8.out0"},
    {"from":"dev10.in0","to":"dev2.out0"},
    {"from":"dev10.in1","to":"dev3.out0"},
    {"from":"dev11.in0","to":"dev4.out0"},
    {"from":"dev11.in1","to":"dev10.out0"}
  ]
}

// Add8
export const Add8Device: Device = {
  name: 'Add8',
  height: 450,
  noRender: true,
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
}

// Add16
export const Add16Device: Device = {
  name: 'Add16',
  height: 250,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":32,"y":24,"label":"c"},
    {"type":"Add8","id":"dev1","x":208,"y":56,"label":"Add8"},
    {"type":"Add8","id":"dev2","x":208,"y":112,"label":"Add8"},
    {"type":"SplitWord","id":"dev3","x":96,"y":72,"label":"SplitWord"},
    {"type":"In","id":"dev4","x":32,"y":72,"label":"a"},
    {"type":"In","id":"dev5","x":32,"y":128,"label":"b"},
    {"type":"SplitWord","id":"dev6","x":96,"y":128,"label":"SplitWord"},
    {"type":"Out","id":"dev7","x":416,"y":128,"label":"carry"},
    {"type":"JoinByte","id":"dev8","x":320,"y":64,"label":"JoinByte"},
    {"type":"Out","id":"dev9","x":416,"y":64,"label":"sum"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev1.in1","to":"dev3.out0"},
    {"from":"dev1.in2","to":"dev6.out0"},
    {"from":"dev2.in0","to":"dev1.out1"},
    {"from":"dev2.in1","to":"dev3.out1"},
    {"from":"dev2.in2","to":"dev6.out1"},
    {"from":"dev3.in0","to":"dev4.out0"},
    {"from":"dev6.in0","to":"dev5.out0"},
    {"from":"dev7.in0","to":"dev2.out1"},
    {"from":"dev8.in0","to":"dev1.out0"},
    {"from":"dev8.in1","to":"dev2.out0"},
    {"from":"dev9.in0","to":"dev8.out0"}
  ]
}

// Inc16
export const Inc16Device: Device = {
  name: 'Inc16',
  height: 250,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":24,"y":24,"label":"In"},
    {"type":"Add16","id":"dev1","x":152,"y":16,"label":"Add16"},
    {"type":"Out","id":"dev2","x":248,"y":16,"label":"Out"},
    {"type":"DC","id":"dev3","x":24,"y":72,"label":"DC"},
    {"type":"BusOut","numInputs":16,"label":"BusOut16","id":"dev4","x":80,"y":80}
  ],
  "connectors":[
    {"from":"dev1.in1","to":"dev0.out0"},
    {"from":"dev1.in2","to":"dev4.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev4.in0","to":"dev3.out0"}
  ]
}

// CZero8
export const CZero8Device: Device = {
  name: 'CZero8',
  width: 600,
  height: 200,
  noRender: true,
  noToolbox: true,
  "devices":[
    {"type":"In","id":"dev0","x":24,"y":80,"label":"zero"},
    {"type":"NOT","id":"dev1","x":64,"y":80,"label":"NOT"},
    {"type":"BusOut","id":"dev2","x":120,"y":56,"label":"BusOut"},
    {"type":"And8","id":"dev3","x":192,"y":32,"label":"And8"},
    {"type":"Out","id":"dev4","x":248,"y":32,"label":"Out"},
    {"type":"In","id":"dev5","x":24,"y":24,"label":"x"}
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
    {"from":"dev3.in0","to":"dev5.out0"},
    {"from":"dev3.in1","to":"dev2.out0"},
    {"from":"dev4.in0","to":"dev3.out0"}
  ]
}

// CZero16
export const CZero16Device: Device = {
  name: 'CZero16',
  height: 250,
  noRender: true,
  noToolbox: true,
  "devices":[
    {"type":"CZero8","id":"dev0","x":192,"y":32,"label":"CZero8"},
    {"type":"CZero8","id":"dev1","x":192,"y":80,"label":"CZero8"},
    {"type":"Out","id":"dev2","x":392,"y":56,"label":"Out"},
    {"type":"In","id":"dev3","x":24,"y":112,"label":"zero"},
    {"type":"JoinByte","id":"dev4","x":288,"y":56,"label":"JoinByte"},
    {"type":"SplitWord","id":"dev5","x":80,"y":32,"label":"SplitWord"},
    {"type":"In","id":"dev6","x":24,"y":32,"label":"x"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev5.out0"},
    {"from":"dev0.in1","to":"dev3.out0"},
    {"from":"dev1.in0","to":"dev5.out1"},
    {"from":"dev1.in1","to":"dev3.out0"},
    {"from":"dev2.in0","to":"dev4.out0"},
    {"from":"dev4.in0","to":"dev0.out0"},
    {"from":"dev4.in1","to":"dev1.out0"},
    {"from":"dev5.in0","to":"dev6.out0"}
  ]
}

// CFlip8
export const CFlip8Device: Device = {
  name: 'CFlip8',
  width: 600,
  height: 300,
  noRender: true,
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
}

// CFlip16
export const CFlip16Device: Device = {
  name: 'CFlip16',
  height: 200,
  noRender: true,
  noToolbox: true,
  "devices":[
    {"type":"In","id":"dev0","x":24,"y":24,"label":"x"},
    {"type":"CFlip8","id":"dev1","x":192,"y":24,"label":"CFlip8"},
    {"type":"CFlip8","id":"dev2","x":192,"y":72,"label":"CFlip8"},
    {"type":"Out","id":"dev3","x":400,"y":48,"label":"Out"},
    {"type":"SplitWord","id":"dev4","x":88,"y":24,"label":"SplitWord"},
    {"type":"JoinByte","id":"dev5","x":296,"y":48,"label":"JoinByte"},
    {"type":"In","id":"dev6","x":24,"y":80,"label":"flip"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev4.out0"},
    {"from":"dev1.in1","to":"dev6.out0"},
    {"from":"dev2.in0","to":"dev4.out1"},
    {"from":"dev2.in1","to":"dev6.out0"},
    {"from":"dev3.in0","to":"dev5.out0"},
    {"from":"dev4.in0","to":"dev0.out0"},
    {"from":"dev5.in0","to":"dev1.out0"},
    {"from":"dev5.in1","to":"dev2.out0"}
  ]
}

export const CZeroFlip8Device: Device = {
  name: 'CZeroFlip8',
  height:200,
  noRender: true,
  noToolbox: true,
  "devices":[
    {"type":"CZero8","id":"dev0","x":88,"y":40,"label":"CZero8"},
    {"type":"CFlip8","id":"dev1","x":192,"y":40,"label":"CFlip8"},
    {"type":"In","id":"dev2","x":24,"y":24,"label":"x"},
    {"type":"In","id":"dev3","x":24,"y":72,"label":"z"},
    {"type":"In","id":"dev4","x":24,"y":120,"label":"n"},
    {"type":"Out","id":"dev5","x":288,"y":40,"label":"Out"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev2.out0"},
    {"from":"dev0.in1","to":"dev3.out0"},
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev1.in1","to":"dev4.out0"},
    {"from":"dev5.in0","to":"dev1.out0"}
  ]
}

// CZeroFlip16
export const CZeroFlip16Device: Device = {
  name: 'CZeroFlip16',
  height: 250,
  noRender: true,
  noToolbox: true,
  "devices":[
    {"type":"CZero16","id":"dev0","x":88,"y":40,"label":"CZero16"},
    {"type":"CFlip16","id":"dev1","x":192,"y":40,"label":"CFlip16"},
    {"type":"In","id":"dev2","x":24,"y":24,"label":"x"},
    {"type":"In","id":"dev3","x":24,"y":72,"label":"z"},
    {"type":"In","id":"dev4","x":24,"y":120,"label":"n"},
    {"type":"Out","id":"dev5","x":288,"y":40,"label":"Out"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev2.out0"},
    {"from":"dev0.in1","to":"dev3.out0"},
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev1.in1","to":"dev4.out0"},
    {"from":"dev5.in0","to":"dev1.out0"}
  ]
}

// ALU
export const AluDevice: Device = {
  name: 'ALU',
  width: 900,
  height: 500,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":24,"y":368,"label":"f"},
    {"type":"In","id":"dev1","x":24,"y":416,"label":"no"},
    {"type":"Out","id":"dev2","x":624,"y":224,"label":"zr"},
    {"type":"CZeroFlip16","id":"dev3","x":96,"y":224,"label":"CZeroFlip16"},
    {"type":"In","id":"dev4","x":24,"y":232,"label":"zy"},
    {"type":"In","id":"dev5","x":24,"y":280,"label":"ny"},
    {"type":"In","id":"dev6","x":24,"y":72,"label":"zx"},
    {"type":"In","id":"dev7","x":24,"y":120,"label":"nx"},
    {"type":"In","id":"dev8","x":24,"y":24,"label":"x"},
    {"type":"In","id":"dev9","x":24,"y":184,"label":"y"},
    {"type":"And16","id":"dev10","x":216,"y":88,"label":"And16"},
    {"type":"CFlip16","id":"dev11","x":408,"y":224,"label":"CFlip16"},
    {"type":"Add16","id":"dev12","x":200,"y":192,"label":"Add16"},
    {"type":"Mux2Way16","id":"dev13","x":312,"y":184,"label":"Mux2Way16"},
    {"type":"CZeroFlip16","id":"dev14","x":96,"y":64,"label":"CZeroFlip16"},
    {"type":"Out","id":"dev15","x":624,"y":96,"label":"o"},
    {"type":"Out","id":"dev16","x":624,"y":408,"label":"ng"},
    {"type":"BusIn","id":"dev17","x":520,"y":296,"numOutputs":16,"label":"BusIn16"},
    {"type":"Or16Way","id":"dev18","x":520,"y":224,"label":"Or16Way"},
    {"type":"NOT","id":"dev19","x":568,"y":224,"label":"NOT"}
  ],
  "connectors":[
    {"from":"dev2.in0","to":"dev19.out0"},
    {"from":"dev3.in0","to":"dev9.out0"},
    {"from":"dev3.in1","to":"dev4.out0"},
    {"from":"dev3.in2","to":"dev5.out0"},
    {"from":"dev10.in0","to":"dev14.out0"},
    {"from":"dev10.in1","to":"dev3.out0"},
    {"from":"dev11.in0","to":"dev13.out0"},
    {"from":"dev11.in1","to":"dev1.out0"},
    {"from":"dev12.in1","to":"dev14.out0"},
    {"from":"dev12.in2","to":"dev3.out0"},
    {"from":"dev13.in0","to":"dev10.out0"},
    {"from":"dev13.in1","to":"dev12.out0"},
    {"from":"dev13.in2","to":"dev0.out0"},
    {"from":"dev14.in0","to":"dev8.out0"},
    {"from":"dev14.in1","to":"dev6.out0"},
    {"from":"dev14.in2","to":"dev7.out0"},
    {"from":"dev15.in0","to":"dev11.out0"},
    {"from":"dev16.in0","to":"dev17.out15"},
    {"from":"dev17.in0","to":"dev11.out0"},
    {"from":"dev18.in0","to":"dev11.out0"},
    {"from":"dev19.in0","to":"dev18.out0"}
  ]
}

// RS-FF
export const RsffDevice: Device = {
  name: 'RS-FF',
  height: 150,
  "devices":[
    {"type":"NOR","id":"dev0","x":160,"y":16,"label":"NOR"},
    {"type":"Toggle","id":"dev1","x":64,"y":64,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev2","x":64,"y":16,"label":"Toggle","state":{"on":true}},
    {"type":"NOR","id":"dev3","x":160,"y":64,"label":"NOR"},
    {"type":"In","id":"dev4","x":112,"y":16,"label":"R"},
    {"type":"In","id":"dev5","x":112,"y":64,"label":"S"},
    {"type":"LED","id":"dev6","x":256,"y":16,"label":"LED"},
    {"type":"Out","id":"dev7","x":208,"y":16,"label":"Q"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev4.out0"},
    {"from":"dev0.in1","to":"dev3.out0"},
    {"from":"dev3.in0","to":"dev0.out0"},
    {"from":"dev3.in1","to":"dev5.out0"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev1.out0"},
    {"from":"dev6.in0","to":"dev7.out0"},
    {"from":"dev7.in0","to":"dev0.out0"}
  ]
}

// D-FF
export const DffDevice: Device = {
  name: 'D-FF',
  height: 150,
  // "devices":[
  //   {"type":"Toggle","id":"dev0","x":64,"y":16,"label":"Toggle","state":{"on":false}},
  //   {"type":"Toggle","id":"dev1","x":64,"y":64,"label":"Toggle","state":{"on":true}},
  //   {"type":"In","id":"dev2","x":112,"y":16,"label":"D"},
  //   {"type":"In","id":"dev3","x":112,"y":64,"label":"CLK"},
  //   {"type":"NOT","id":"dev4","x":160,"y":16,"label":"NOT"},
  //   {"type":"LED","id":"dev5","x":384,"y":32,"label":"LED"},
  //   {"type":"AND","id":"dev6","x":208,"y":16,"label":"AND"},
  //   {"type":"RS-FF","id":"dev7","x":256,"y":32,"label":"RS-FF"},
  //   {"type":"Out","id":"dev8","x":336,"y":32,"label":"Out"},
  //   {"type":"AND","id":"dev9","x":208,"y":64,"label":"AND"}
  // ],
  // "connectors":[
  //   {"from":"dev2.in0","to":"dev0.out0"},
  //   {"from":"dev3.in0","to":"dev1.out0"},
  //   {"from":"dev4.in0","to":"dev2.out0"},
  //   {"from":"dev5.in0","to":"dev8.out0"},
  //   {"from":"dev6.in0","to":"dev4.out0"},
  //   {"from":"dev6.in1","to":"dev3.out0"},
  //   {"from":"dev7.in0","to":"dev6.out0"},
  //   {"from":"dev7.in1","to":"dev9.out0"},
  //   {"from":"dev8.in0","to":"dev7.out0"},
  //   {"from":"dev9.in0","to":"dev2.out0"},
  //   {"from":"dev9.in1","to":"dev3.out0"}
  // ]
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":16,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev1","x":64,"y":64,"label":"Toggle","state":{"on":true}},
    {"type":"In","id":"dev2","x":112,"y":16,"label":"D"},
    {"type":"In","id":"dev3","x":112,"y":64,"label":"CLK"},
    {"type":"NOT","id":"dev4","x":160,"y":16,"label":"NOT"},
    {"type":"LED","id":"dev5","x":384,"y":32,"label":"LED"},
    {"type":"Out","id":"dev6","x":336,"y":32,"label":"Out"},
    {"type":"NAND","id":"dev7","x":216,"y":16,"label":"NAND"},
    {"type":"NAND","id":"dev8","x":216,"y":64,"label":"NAND"},
    {"type":"NAND","id":"dev9","x":272,"y":16,"label":"NAND"},
    {"type":"NAND","id":"dev10","x":272,"y":64,"label":"NAND"}
  ],
  "connectors":[
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev1.out0"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev6.out0"},
    {"from":"dev6.in0","to":"dev10.out0"},
    {"from":"dev7.in0","to":"dev4.out0"},
    {"from":"dev7.in1","to":"dev3.out0"},
    {"from":"dev8.in0","to":"dev2.out0"},
    {"from":"dev8.in1","to":"dev3.out0"},
    {"from":"dev9.in0","to":"dev7.out0"},
    {"from":"dev9.in1","to":"dev10.out0"},
    {"from":"dev10.in0","to":"dev9.out0"},
    {"from":"dev10.in1","to":"dev8.out0"}
  ]
}

// Bit
export const BitDevice: Device = {
  name: 'Bit',
  height: 200,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":16,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev1","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"D-FF","id":"dev2","x":240,"y":48,"label":"D-FF"},
    {"type":"Out","id":"dev3","x":320,"y":48,"label":"Out"},
    {"type":"Toggle","id":"dev4","x":64,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev5","x":112,"y":16,"label":"in"},
    {"type":"In","id":"dev6","x":112,"y":72,"label":"load"},
    {"type":"In","id":"dev7","x":112,"y":120,"label":"CLK"},
    {"type":"LED","id":"dev8","x":368,"y":48,"label":"LED"},
    {"type":"Mux","id":"dev9","x":160,"y":32,"label":"Mux"}
  ],
  "connectors":[
    {"from":"dev2.in0","to":"dev9.out0"},
    {"from":"dev2.in1","to":"dev7.out0"},
    {"from":"dev3.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev0.out0"},
    {"from":"dev6.in0","to":"dev1.out0"},
    {"from":"dev7.in0","to":"dev4.out0"},
    {"from":"dev8.in0","to":"dev3.out0"},
    {"from":"dev9.in0","to":"dev2.out0"},
    {"from":"dev9.in1","to":"dev5.out0"},
    {"from":"dev9.in2","to":"dev6.out0"}
  ]
}

// Register8
export const Register8Device: Device = {
  name: 'Register8',
  width:800,
  height:450,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":120,"y":312,"label":"load"},
    {"type":"In","id":"dev1","x":120,"y":360,"label":"CLK"},
    {"type":"Bit","id":"dev2","x":264,"y":80,"label":"Bit"},
    {"type":"Bit","id":"dev3","x":264,"y":128,"label":"Bit"},
    {"type":"Bit","id":"dev4","x":264,"y":176,"label":"Bit"},
    {"type":"Bit","id":"dev5","x":264,"y":224,"label":"Bit"},
    {"type":"Bit","id":"dev6","x":264,"y":272,"label":"Bit"},
    {"type":"Bit","id":"dev7","x":264,"y":320,"label":"Bit"},
    {"type":"Bit","id":"dev8","x":264,"y":368,"label":"Bit"},
    {"type":"BusOut","id":"dev9","x":360,"y":184,"label":"BusOut"},
    {"type":"Out","id":"dev10","x":416,"y":208,"label":"Out"},
    {"type":"Toggle","id":"dev11","x":72,"y":360,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev12","x":72,"y":312,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev13","x":72,"y":24,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev14","x":72,"y":40,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev15","x":72,"y":56,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev16","x":72,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev17","x":72,"y":88,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev18","x":72,"y":104,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev19","x":72,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev20","x":72,"y":136,"label":"Toggle","state":{"on":false}},
    {"type":"LED","id":"dev21","x":528,"y":96,"label":"LED"},
    {"type":"LED","id":"dev22","x":528,"y":128,"label":"LED"},
    {"type":"LED","id":"dev23","x":528,"y":160,"label":"LED"},
    {"type":"LED","id":"dev24","x":528,"y":192,"label":"LED"},
    {"type":"LED","id":"dev25","x":528,"y":224,"label":"LED"},
    {"type":"LED","id":"dev26","x":528,"y":256,"label":"LED"},
    {"type":"LED","id":"dev27","x":528,"y":288,"label":"LED"},
    {"type":"LED","id":"dev28","x":528,"y":320,"label":"LED"},
    {"type":"BusIn","id":"dev29","x":472,"y":184,"label":"BusIn"},
    {"type":"Bit","id":"dev30","x":264,"y":32,"label":"Bit"},
    {"type":"In","id":"dev31","x":120,"y":136,"label":"In"},
    {"type":"BusIn","id":"dev32","x":192,"y":48,"label":"BusIn"},
    {"type":"BusOut","id":"dev33","x":120,"y":48,"label":"BusOut"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev12.out0"},
    {"from":"dev1.in0","to":"dev11.out0"},
    {"from":"dev2.in0","to":"dev32.out1"},
    {"from":"dev2.in1","to":"dev0.out0"},
    {"from":"dev2.in2","to":"dev1.out0"},
    {"from":"dev3.in0","to":"dev32.out2"},
    {"from":"dev3.in1","to":"dev0.out0"},
    {"from":"dev3.in2","to":"dev1.out0"},
    {"from":"dev4.in0","to":"dev32.out3"},
    {"from":"dev4.in1","to":"dev0.out0"},
    {"from":"dev4.in2","to":"dev1.out0"},
    {"from":"dev5.in0","to":"dev32.out4"},
    {"from":"dev5.in1","to":"dev0.out0"},
    {"from":"dev5.in2","to":"dev1.out0"},
    {"from":"dev6.in0","to":"dev32.out5"},
    {"from":"dev6.in1","to":"dev0.out0"},
    {"from":"dev6.in2","to":"dev1.out0"},
    {"from":"dev7.in0","to":"dev32.out6"},
    {"from":"dev7.in1","to":"dev0.out0"},
    {"from":"dev7.in2","to":"dev1.out0"},
    {"from":"dev8.in0","to":"dev32.out7"},
    {"from":"dev8.in1","to":"dev0.out0"},
    {"from":"dev8.in2","to":"dev1.out0"},
    {"from":"dev9.in0","to":"dev30.out0"},
    {"from":"dev9.in1","to":"dev2.out0"},
    {"from":"dev9.in2","to":"dev3.out0"},
    {"from":"dev9.in3","to":"dev4.out0"},
    {"from":"dev9.in4","to":"dev5.out0"},
    {"from":"dev9.in5","to":"dev6.out0"},
    {"from":"dev9.in6","to":"dev7.out0"},
    {"from":"dev9.in7","to":"dev8.out0"},
    {"from":"dev10.in0","to":"dev9.out0"},
    {"from":"dev21.in0","to":"dev29.out0"},
    {"from":"dev22.in0","to":"dev29.out1"},
    {"from":"dev23.in0","to":"dev29.out2"},
    {"from":"dev24.in0","to":"dev29.out3"},
    {"from":"dev25.in0","to":"dev29.out4"},
    {"from":"dev26.in0","to":"dev29.out5"},
    {"from":"dev27.in0","to":"dev29.out6"},
    {"from":"dev28.in0","to":"dev29.out7"},
    {"from":"dev29.in0","to":"dev10.out0"},
    {"from":"dev30.in0","to":"dev32.out0"},
    {"from":"dev30.in1","to":"dev0.out0"},
    {"from":"dev30.in2","to":"dev1.out0"},
    {"from":"dev31.in0","to":"dev33.out0"},
    {"from":"dev32.in0","to":"dev31.out0"},
    {"from":"dev33.in0","to":"dev13.out0"},
    {"from":"dev33.in1","to":"dev14.out0"},
    {"from":"dev33.in2","to":"dev15.out0"},
    {"from":"dev33.in3","to":"dev16.out0"},
    {"from":"dev33.in4","to":"dev17.out0"},
    {"from":"dev33.in5","to":"dev18.out0"},
    {"from":"dev33.in6","to":"dev19.out0"},
    {"from":"dev33.in7","to":"dev20.out0"}
  ]
}

export const RAM2Device: Device = {
  name: 'RAM2',
  width:800,
  height:500,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":120,"y":296,"label":"load"},
    {"type":"In","id":"dev1","x":120,"y":344,"label":"CLK"},
    {"type":"Out","id":"dev2","x":504,"y":160,"label":"Out"},
    {"type":"Toggle","id":"dev3","x":72,"y":344,"label":"d0","state":{"on":true}},
    {"type":"Toggle","id":"dev4","x":72,"y":296,"label":"d1","state":{"on":true}},
    {"type":"Toggle","id":"dev5","x":72,"y":24,"label":"d2","state":{"on":true}},
    {"type":"Toggle","id":"dev6","x":72,"y":40,"label":"d3","state":{"on":false}},
    {"type":"Toggle","id":"dev7","x":72,"y":56,"label":"d4","state":{"on":false}},
    {"type":"Toggle","id":"dev8","x":72,"y":72,"label":"d5","state":{"on":false}},
    {"type":"Toggle","id":"dev9","x":72,"y":88,"label":"d6","state":{"on":false}},
    {"type":"Toggle","id":"dev10","x":72,"y":104,"label":"d7","state":{"on":false}},
    {"type":"Toggle","id":"dev11","x":72,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev12","x":72,"y":136,"label":"Toggle","state":{"on":false}},
    {"type":"LED","id":"dev13","x":616,"y":48,"label":"LED"},
    {"type":"LED","id":"dev14","x":616,"y":80,"label":"LED"},
    {"type":"LED","id":"dev15","x":616,"y":112,"label":"LED"},
    {"type":"LED","id":"dev16","x":616,"y":144,"label":"LED"},
    {"type":"LED","id":"dev17","x":616,"y":176,"label":"LED"},
    {"type":"LED","id":"dev18","x":616,"y":208,"label":"LED"},
    {"type":"LED","id":"dev19","x":616,"y":240,"label":"LED"},
    {"type":"LED","id":"dev20","x":616,"y":272,"label":"LED"},
    {"type":"BusIn","id":"dev21","x":560,"y":136,"label":"BusIn"},
    {"type":"In","id":"dev22","x":120,"y":136,"label":"In"},
    {"type":"BusOut","id":"dev23","x":120,"y":48,"label":"BusOut"},
    {"type":"Toggle","id":"dev24","x":72,"y":208,"label":"Toggle","state":{"on":false}},
    {"type":"Register8","id":"dev25","x":304,"y":32,"label":"Register8"},
    {"type":"Register8","id":"dev26","x":304,"y":104,"label":"Register8"},
    {"type":"In","id":"dev27","x":120,"y":208,"label":"adr0"},
    {"type":"Mux2Way8","id":"dev28","x":416,"y":72,"label":"Mux2Way8"},
    {"type":"DMux","id":"dev29","x":176,"y":152,"label":"DMux"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev4.out0"},
    {"from":"dev1.in0","to":"dev3.out0"},
    {"from":"dev2.in0","to":"dev28.out0"},
    {"from":"dev13.in0","to":"dev21.out0"},
    {"from":"dev14.in0","to":"dev21.out1"},
    {"from":"dev15.in0","to":"dev21.out2"},
    {"from":"dev16.in0","to":"dev21.out3"},
    {"from":"dev17.in0","to":"dev21.out4"},
    {"from":"dev18.in0","to":"dev21.out5"},
    {"from":"dev19.in0","to":"dev21.out6"},
    {"from":"dev20.in0","to":"dev21.out7"},
    {"from":"dev21.in0","to":"dev2.out0"},
    {"from":"dev22.in0","to":"dev23.out0"},
    {"from":"dev23.in0","to":"dev5.out0"},
    {"from":"dev23.in1","to":"dev6.out0"},
    {"from":"dev23.in2","to":"dev7.out0"},
    {"from":"dev23.in3","to":"dev8.out0"},
    {"from":"dev23.in4","to":"dev9.out0"},
    {"from":"dev23.in5","to":"dev10.out0"},
    {"from":"dev23.in6","to":"dev11.out0"},
    {"from":"dev23.in7","to":"dev12.out0"},
    {"from":"dev25.in0","to":"dev22.out0"},
    {"from":"dev25.in1","to":"dev29.out0"},
    {"from":"dev25.in2","to":"dev1.out0"},
    {"from":"dev26.in0","to":"dev22.out0"},
    {"from":"dev26.in1","to":"dev29.out1"},
    {"from":"dev26.in2","to":"dev1.out0"},
    {"from":"dev27.in0","to":"dev24.out0"},
    {"from":"dev28.in0","to":"dev25.out0"},
    {"from":"dev28.in1","to":"dev26.out0"},
    {"from":"dev28.in2","to":"dev27.out0"},
    {"from":"dev29.in0","to":"dev0.out0"},
    {"from":"dev29.in1","to":"dev27.out0"}
  ]
}

export const RAM4Device: Device = {
  name: 'RAM4',
  width:800,
  height:500,
  halfPitch: true,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":120,"y":328,"label":"load"},
    {"type":"In","id":"dev1","x":120,"y":376,"label":"CLK"},
    {"type":"Out","id":"dev2","x":504,"y":160,"label":"Out"},
    {"type":"Toggle","id":"dev3","x":72,"y":376,"label":"d0","state":{"on":true}},
    {"type":"Toggle","id":"dev4","x":72,"y":328,"label":"d1","state":{"on":true}},
    {"type":"Toggle","id":"dev5","x":72,"y":24,"label":"d2","state":{"on":true}},
    {"type":"Toggle","id":"dev6","x":72,"y":40,"label":"d3","state":{"on":false}},
    {"type":"Toggle","id":"dev7","x":72,"y":56,"label":"d4","state":{"on":false}},
    {"type":"Toggle","id":"dev8","x":72,"y":72,"label":"d5","state":{"on":false}},
    {"type":"Toggle","id":"dev9","x":72,"y":88,"label":"d6","state":{"on":false}},
    {"type":"Toggle","id":"dev10","x":72,"y":104,"label":"d7","state":{"on":false}},
    {"type":"Toggle","id":"dev11","x":72,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev12","x":72,"y":136,"label":"Toggle","state":{"on":false}},
    {"type":"LED","id":"dev13","x":616,"y":48,"label":"LED"},
    {"type":"LED","id":"dev14","x":616,"y":80,"label":"LED"},
    {"type":"LED","id":"dev15","x":616,"y":112,"label":"LED"},
    {"type":"LED","id":"dev16","x":616,"y":144,"label":"LED"},
    {"type":"LED","id":"dev17","x":616,"y":176,"label":"LED"},
    {"type":"LED","id":"dev18","x":616,"y":208,"label":"LED"},
    {"type":"LED","id":"dev19","x":616,"y":240,"label":"LED"},
    {"type":"LED","id":"dev20","x":616,"y":272,"label":"LED"},
    {"type":"BusIn","id":"dev21","x":560,"y":136,"label":"BusIn"},
    {"type":"In","id":"dev22","x":120,"y":136,"label":"In"},
    {"type":"BusOut","id":"dev23","x":120,"y":48,"label":"BusOut"},
    {"type":"Toggle","id":"dev24","x":72,"y":208,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev25","x":120,"y":208,"label":"adr0"},
    {"type":"Mux2Way8","id":"dev26","x":416,"y":72,"label":"Mux2Way8"},
    {"type":"Toggle","id":"dev27","x":72,"y":256,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev28","x":120,"y":256,"label":"adr1"},
    {"type":"RAM2","id":"dev29","x":304,"y":32,"label":"RAM2"},
    {"type":"RAM2","id":"dev30","x":304,"y":112,"label":"RAM2"},
    {"type":"DMux","id":"dev31","x":184,"y":152,"label":"DMux"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev4.out0"},
    {"from":"dev1.in0","to":"dev3.out0"},
    {"from":"dev2.in0","to":"dev26.out0"},
    {"from":"dev13.in0","to":"dev21.out0"},
    {"from":"dev14.in0","to":"dev21.out1"},
    {"from":"dev15.in0","to":"dev21.out2"},
    {"from":"dev16.in0","to":"dev21.out3"},
    {"from":"dev17.in0","to":"dev21.out4"},
    {"from":"dev18.in0","to":"dev21.out5"},
    {"from":"dev19.in0","to":"dev21.out6"},
    {"from":"dev20.in0","to":"dev21.out7"},
    {"from":"dev21.in0","to":"dev2.out0"},
    {"from":"dev22.in0","to":"dev23.out0"},
    {"from":"dev23.in0","to":"dev5.out0"},
    {"from":"dev23.in1","to":"dev6.out0"},
    {"from":"dev23.in2","to":"dev7.out0"},
    {"from":"dev23.in3","to":"dev8.out0"},
    {"from":"dev23.in4","to":"dev9.out0"},
    {"from":"dev23.in5","to":"dev10.out0"},
    {"from":"dev23.in6","to":"dev11.out0"},
    {"from":"dev23.in7","to":"dev12.out0"},
    {"from":"dev25.in0","to":"dev24.out0"},
    {"from":"dev26.in0","to":"dev29.out0"},
    {"from":"dev26.in1","to":"dev30.out0"},
    {"from":"dev26.in2","to":"dev28.out0"},
    {"from":"dev28.in0","to":"dev27.out0"},
    {"from":"dev29.in0","to":"dev22.out0"},
    {"from":"dev29.in1","to":"dev25.out0"},
    {"from":"dev29.in2","to":"dev31.out0"},
    {"from":"dev29.in3","to":"dev1.out0"},
    {"from":"dev30.in0","to":"dev22.out0"},
    {"from":"dev30.in1","to":"dev25.out0"},
    {"from":"dev30.in2","to":"dev31.out1"},
    {"from":"dev30.in3","to":"dev1.out0"},
    {"from":"dev31.in0","to":"dev0.out0"},
    {"from":"dev31.in1","to":"dev28.out0"}
  ]
}

export const RAM8Device: Device = {
  name: 'RAM8',
  width:800,
  height:500,
  halfPitch: true,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":120,"y":376,"label":"load"},
    {"type":"In","id":"dev1","x":120,"y":424,"label":"CLK"},
    {"type":"Out","id":"dev2","x":504,"y":160,"label":"Out"},
    {"type":"Toggle","id":"dev3","x":72,"y":424,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev4","x":72,"y":376,"label":"Toggle","state":{"on":true}},
    {"type":"LED","id":"dev5","x":616,"y":48,"label":"LED"},
    {"type":"LED","id":"dev6","x":616,"y":80,"label":"LED"},
    {"type":"LED","id":"dev7","x":616,"y":112,"label":"LED"},
    {"type":"LED","id":"dev8","x":616,"y":144,"label":"LED"},
    {"type":"LED","id":"dev9","x":616,"y":176,"label":"LED"},
    {"type":"LED","id":"dev10","x":616,"y":208,"label":"LED"},
    {"type":"LED","id":"dev11","x":616,"y":240,"label":"LED"},
    {"type":"LED","id":"dev12","x":616,"y":272,"label":"LED"},
    {"type":"BusIn","id":"dev13","x":560,"y":136,"label":"BusIn"},
    {"type":"In","id":"dev14","x":120,"y":136,"label":"In"},
    {"type":"BusOut","id":"dev15","x":120,"y":48,"label":"BusOut"},
    {"type":"Toggle","id":"dev16","x":72,"y":208,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev17","x":120,"y":208,"label":"adr0"},
    {"type":"Mux2Way8","id":"dev18","x":416,"y":72,"label":"Mux2Way8"},
    {"type":"Toggle","id":"dev19","x":72,"y":256,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev20","x":120,"y":256,"label":"adr1"},
    {"type":"Toggle","id":"dev21","x":72,"y":304,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev22","x":120,"y":304,"label":"adr2"},
    {"type":"RAM4","id":"dev23","x":304,"y":40,"label":"RAM4"},
    {"type":"RAM4","id":"dev24","x":304,"y":136,"label":"RAM4"},
    {"type":"Toggle","id":"dev25","x":72,"y":24,"label":"d0","state":{"on":true}},
    {"type":"Toggle","id":"dev26","x":72,"y":40,"label":"d1","state":{"on":false}},
    {"type":"Toggle","id":"dev27","x":72,"y":56,"label":"d2","state":{"on":false}},
    {"type":"Toggle","id":"dev28","x":72,"y":72,"label":"d3","state":{"on":false}},
    {"type":"Toggle","id":"dev29","x":72,"y":88,"label":"d4","state":{"on":false}},
    {"type":"Toggle","id":"dev30","x":72,"y":104,"label":"d5","state":{"on":false}},
    {"type":"Toggle","id":"dev31","x":72,"y":120,"label":"d6","state":{"on":false}},
    {"type":"Toggle","id":"dev32","x":72,"y":136,"label":"d7","state":{"on":false}},
    {"type":"DMux","id":"dev33","x":184,"y":312,"label":"DMux"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev4.out0"},
    {"from":"dev1.in0","to":"dev3.out0"},
    {"from":"dev2.in0","to":"dev18.out0"},
    {"from":"dev5.in0","to":"dev13.out0"},
    {"from":"dev6.in0","to":"dev13.out1"},
    {"from":"dev7.in0","to":"dev13.out2"},
    {"from":"dev8.in0","to":"dev13.out3"},
    {"from":"dev9.in0","to":"dev13.out4"},
    {"from":"dev10.in0","to":"dev13.out5"},
    {"from":"dev11.in0","to":"dev13.out6"},
    {"from":"dev12.in0","to":"dev13.out7"},
    {"from":"dev13.in0","to":"dev2.out0"},
    {"from":"dev14.in0","to":"dev15.out0"},
    {"from":"dev15.in0","to":"dev25.out0"},
    {"from":"dev15.in1","to":"dev26.out0"},
    {"from":"dev15.in2","to":"dev27.out0"},
    {"from":"dev15.in3","to":"dev28.out0"},
    {"from":"dev15.in4","to":"dev29.out0"},
    {"from":"dev15.in5","to":"dev30.out0"},
    {"from":"dev15.in6","to":"dev31.out0"},
    {"from":"dev15.in7","to":"dev32.out0"},
    {"from":"dev17.in0","to":"dev16.out0"},
    {"from":"dev18.in0","to":"dev23.out0"},
    {"from":"dev18.in1","to":"dev24.out0"},
    {"from":"dev18.in2","to":"dev22.out0"},
    {"from":"dev20.in0","to":"dev19.out0"},
    {"from":"dev22.in0","to":"dev21.out0"},
    {"from":"dev23.in0","to":"dev14.out0"},
    {"from":"dev23.in1","to":"dev17.out0"},
    {"from":"dev23.in2","to":"dev20.out0"},
    {"from":"dev23.in3","to":"dev33.out0"},
    {"from":"dev23.in4","to":"dev1.out0"},
    {"from":"dev24.in0","to":"dev14.out0"},
    {"from":"dev24.in1","to":"dev17.out0"},
    {"from":"dev24.in2","to":"dev20.out0"},
    {"from":"dev24.in3","to":"dev33.out1"},
    {"from":"dev24.in4","to":"dev1.out0"},
    {"from":"dev33.in0","to":"dev0.out0"},
    {"from":"dev33.in1","to":"dev22.out0"}
  ]
}

export const RAM16Device: Device = {
  name: 'RAM16',
  width:800,
  height:600,
  halfPitch: true,
//  // noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":120,"y":408,"label":"load"},
    {"type":"In","id":"dev1","x":120,"y":456,"label":"CLK"},
    {"type":"Out","id":"dev2","x":504,"y":160,"label":"Out"},
    {"type":"Toggle","id":"dev3","x":72,"y":456,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev4","x":72,"y":408,"label":"Toggle","state":{"on":true}},
    {"type":"LED","id":"dev5","x":616,"y":48,"label":"LED"},
    {"type":"LED","id":"dev6","x":616,"y":80,"label":"LED"},
    {"type":"LED","id":"dev7","x":616,"y":112,"label":"LED"},
    {"type":"LED","id":"dev8","x":616,"y":144,"label":"LED"},
    {"type":"LED","id":"dev9","x":616,"y":176,"label":"LED"},
    {"type":"LED","id":"dev10","x":616,"y":208,"label":"LED"},
    {"type":"LED","id":"dev11","x":616,"y":240,"label":"LED"},
    {"type":"LED","id":"dev12","x":616,"y":272,"label":"LED"},
    {"type":"BusIn","id":"dev13","x":560,"y":136,"label":"BusIn"},
    {"type":"In","id":"dev14","x":120,"y":136,"label":"In"},
    {"type":"BusOut","id":"dev15","x":120,"y":48,"label":"BusOut"},
    {"type":"Toggle","id":"dev16","x":72,"y":248,"label":"Toggle","state":{"on":false}},
    {"type":"Mux2Way8","id":"dev17","x":416,"y":72,"label":"Mux2Way8"},
    {"type":"Toggle","id":"dev18","x":72,"y":296,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev19","x":72,"y":344,"label":"Toggle","state":{"on":false}},
    {"type":"DMux","id":"dev20","x":184,"y":312,"label":"DMux"},
    {"type":"Toggle","id":"dev21","x":72,"y":24,"label":"d0","state":{"on":true}},
    {"type":"Toggle","id":"dev22","x":72,"y":40,"label":"d1","state":{"on":false}},
    {"type":"Toggle","id":"dev23","x":72,"y":56,"label":"d2","state":{"on":false}},
    {"type":"Toggle","id":"dev24","x":72,"y":72,"label":"d3","state":{"on":false}},
    {"type":"Toggle","id":"dev25","x":72,"y":88,"label":"d4","state":{"on":false}},
    {"type":"Toggle","id":"dev26","x":72,"y":104,"label":"d5","state":{"on":false}},
    {"type":"Toggle","id":"dev27","x":72,"y":120,"label":"d6","state":{"on":false}},
    {"type":"Toggle","id":"dev28","x":72,"y":136,"label":"d7","state":{"on":false}},
    {"type":"Toggle","id":"dev29","x":72,"y":200,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev30","x":120,"y":344,"label":"adr3"},
    {"type":"In","id":"dev31","x":120,"y":296,"label":"adr2"},
    {"type":"In","id":"dev32","x":120,"y":248,"label":"adr1"},
    {"type":"In","id":"dev33","x":120,"y":200,"label":"adr0"},
    {"type":"RAM8","id":"dev34","x":304,"y":152,"label":"RAM8"},
    {"type":"RAM8","id":"dev35","x":304,"y":32,"label":"RAM8"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev4.out0"},
    {"from":"dev1.in0","to":"dev3.out0"},
    {"from":"dev2.in0","to":"dev17.out0"},
    {"from":"dev5.in0","to":"dev13.out0"},
    {"from":"dev6.in0","to":"dev13.out1"},
    {"from":"dev7.in0","to":"dev13.out2"},
    {"from":"dev8.in0","to":"dev13.out3"},
    {"from":"dev9.in0","to":"dev13.out4"},
    {"from":"dev10.in0","to":"dev13.out5"},
    {"from":"dev11.in0","to":"dev13.out6"},
    {"from":"dev12.in0","to":"dev13.out7"},
    {"from":"dev13.in0","to":"dev2.out0"},
    {"from":"dev14.in0","to":"dev15.out0"},
    {"from":"dev15.in0","to":"dev21.out0"},
    {"from":"dev15.in1","to":"dev22.out0"},
    {"from":"dev15.in2","to":"dev23.out0"},
    {"from":"dev15.in3","to":"dev24.out0"},
    {"from":"dev15.in4","to":"dev25.out0"},
    {"from":"dev15.in5","to":"dev26.out0"},
    {"from":"dev15.in6","to":"dev27.out0"},
    {"from":"dev15.in7","to":"dev28.out0"},
    {"from":"dev17.in0","to":"dev35.out0"},
    {"from":"dev17.in1","to":"dev34.out0"},
    {"from":"dev17.in2","to":"dev30.out0"},
    {"from":"dev20.in0","to":"dev0.out0"},
    {"from":"dev20.in1","to":"dev30.out0"},
    {"from":"dev30.in0","to":"dev19.out0"},
    {"from":"dev31.in0","to":"dev18.out0"},
    {"from":"dev32.in0","to":"dev16.out0"},
    {"from":"dev33.in0","to":"dev29.out0"},
    {"from":"dev34.in0","to":"dev14.out0"},
    {"from":"dev34.in1","to":"dev33.out0"},
    {"from":"dev34.in2","to":"dev32.out0"},
    {"from":"dev34.in3","to":"dev31.out0"},
    {"from":"dev34.in4","to":"dev20.out1"},
    {"from":"dev34.in5","to":"dev1.out0"},
    {"from":"dev35.in0","to":"dev14.out0"},
    {"from":"dev35.in1","to":"dev33.out0"},
    {"from":"dev35.in2","to":"dev32.out0"},
    {"from":"dev35.in3","to":"dev31.out0"},
    {"from":"dev35.in4","to":"dev20.out0"},
    {"from":"dev35.in5","to":"dev1.out0"}
  ]
}

export const PC16Device: Device = {
  name: 'PC16',
  width:800,
  height:400,
  noRender: true,
  "devices":[
    {"type":"Toggle","id":"dev0","x":40,"y":256,"label":"Toggle","state":{"on":true}},
    {"type":"Register","dataWidth":16,"label":"Register16","id":"dev1","x":456,"y":224},
    {"type":"Toggle","id":"dev2","x":40,"y":104,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev3","x":40,"y":152,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev4","x":88,"y":104,"label":"reset"},
    {"type":"In","id":"dev5","x":88,"y":152,"label":"load"},
    {"type":"In","id":"dev6","x":88,"y":200,"label":"inc"},
    {"type":"OR","id":"dev7","x":152,"y":128,"label":"OR"},
    {"type":"Toggle","id":"dev8","x":40,"y":200,"label":"Toggle","state":{"on":true}},
    {"type":"OR","id":"dev9","x":200,"y":152,"label":"OR"},
    {"type":"Out","id":"dev10","x":536,"y":232,"label":"Out"},
    {"type":"Toggle","dataWidth":16,"label":"Toggle16","id":"dev11","x":32,"y":312,"state":{"on":[false,false,false,false,false,false,false,false,false,false,false,false,true,true,true,true]}},
    {"type":"LED","dataWidth":16,"label":"LED16","id":"dev12","x":328,"y":312},
    {"type":"In","id":"dev13","x":40,"y":24,"label":"In"},
    {"type":"In","id":"dev14","x":88,"y":256,"label":"CLK"},
    {"type":"Mux2Way16","id":"dev15","x":352,"y":72,"label":"Mux2Way16"},
    {"type":"Mux2Way16","id":"dev16","x":456,"y":104,"label":"Mux2Way16"},
    {"type":"Add16","id":"dev17","x":240,"y":48,"label":"Add16"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev16.out0"},
    {"from":"dev1.in1","to":"dev9.out0"},
    {"from":"dev1.in2","to":"dev14.out0"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev3.out0"},
    {"from":"dev6.in0","to":"dev8.out0"},
    {"from":"dev7.in0","to":"dev4.out0"},
    {"from":"dev7.in1","to":"dev5.out0"},
    {"from":"dev9.in0","to":"dev7.out0"},
    {"from":"dev9.in1","to":"dev6.out0"},
    {"from":"dev10.in0","to":"dev1.out0"},
    {"from":"dev12.in0","to":"dev10.out0"},
    {"from":"dev13.in0","to":"dev11.out0"},
    {"from":"dev14.in0","to":"dev0.out0"},
    {"from":"dev15.in0","to":"dev17.out0"},
    {"from":"dev15.in1","to":"dev13.out0"},
    {"from":"dev15.in2","to":"dev5.out0"},
    {"from":"dev16.in0","to":"dev15.out0"},
    {"from":"dev16.in2","to":"dev4.out0"},
    {"from":"dev17.in0","to":"dev6.out0"},
    {"from":"dev17.in1","to":"dev1.out0"}
  ]
}
