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

// NOT
export const NotDevice: Device = {
  name: 'NOT',
  noRender: true,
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
    {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"Toggle","state":{"on":false}},
    {"type":"DC","id":"dev1","x":16,"y":48,"label":"DC"},
    {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev3","x":112,"y":24,"label":""},
    {"type":"In","id":"dev4","x":112,"y":72,"label":""},
    {"type":"Out","id":"dev5","x":256,"y":48,"label":""},
    {"type":"LED","id":"dev6","x":304,"y":48,"label":"LED"},
    {"type":"OR","id":"dev7","x":160,"y":48,"label":"OR"},
    {"type":"NOT","id":"dev8","x":208,"y":48,"label":"NOT"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev1.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev3.in0","to":"dev0.out0"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev8.out0"},
    {"from":"dev6.in0","to":"dev5.out0"},
    {"from":"dev7.in0","to":"dev3.out0"},
    {"from":"dev7.in1","to":"dev4.out0"},
    {"from":"dev8.in0","to":"dev7.out0"}
  ],
}

// Multiplexor
export const MuxDevice: Device = {
  name: 'Mux',
  height: 200,
  "devices":[
    {"type":"Toggle","id":"dev0","x":64,"y":24,"label":"a","state":{"on":true}},
    {"type":"In","id":"dev1","x":112,"y":24,"label":""},
    {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"b","state":{"on":false}},
    {"type":"In","id":"dev3","x":112,"y":72,"label":""},
    {"type":"Toggle","id":"dev4","x":64,"y":120,"label":"sel","state":{"on":false}},
    {"type":"In","id":"dev5","x":112,"y":120,"label":""},
    {"type":"DC","id":"dev6","x":16,"y":48,"label":"DC"},
    {"type":"NOT","id":"dev7","x":184,"y":40,"label":"NOT"},
    {"type":"AND","id":"dev8","x":232,"y":24,"label":"AND"},
    {"type":"AND","id":"dev9","x":232,"y":72,"label":"AND"},
    {"type":"OR","id":"dev10","x":280,"y":48,"label":"OR"},
    {"type":"Out","id":"dev11","x":328,"y":48,"label":""},
    {"type":"LED","id":"dev12","x":376,"y":48,"label":"LED"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev6.out0"},
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev6.out0"},
    {"from":"dev3.in0","to":"dev2.out0"},
    {"from":"dev4.in0","to":"dev6.out0"},
    {"from":"dev5.in0","to":"dev4.out0"},
    {"from":"dev7.in0","to":"dev5.out0"},
    {"from":"dev8.in0","to":"dev1.out0"},
    {"from":"dev8.in1","to":"dev7.out0"},
    {"from":"dev9.in0","to":"dev3.out0"},
    {"from":"dev9.in1","to":"dev5.out0"},
    {"from":"dev10.in0","to":"dev8.out0"},
    {"from":"dev10.in1","to":"dev9.out0"},
    {"from":"dev11.in0","to":"dev10.out0"},
    {"from":"dev12.in0","to":"dev11.out0"}
  ]
}

// Demultiplexor
export const DMuxDevice: Device = {
  name: 'DMux',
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
    {"type":"Not8","id":"dev0","x":72,"y":24,"label":"Not8"},
    {"type":"In","id":"dev1","x":24,"y":24,"label":""},
    {"type":"Out","id":"dev2","x":120,"y":24,"label":""},
    {"type":"Not8","id":"dev3","x":72,"y":64,"label":"Not8"},
    {"type":"In","id":"dev4","x":24,"y":64,"label":""},
    {"type":"Out","id":"dev5","x":120,"y":64,"label":""}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev1.out0"},
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev4.out0"},
    {"from":"dev5.in0","to":"dev3.out0"}
  ],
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
    {"type":"In","id":"dev0","x":16,"y":24,"label":""},
    {"type":"And8","id":"dev1","x":80,"y":40,"label":"And8"},
    {"type":"Out","id":"dev2","x":128,"y":40,"label":""},
    {"type":"In","id":"dev3","x":24,"y":64,"label":""},
    {"type":"In","id":"dev4","x":16,"y":104,"label":""},
    {"type":"And8","id":"dev5","x":80,"y":120,"label":"And8"},
    {"type":"Out","id":"dev6","x":128,"y":120,"label":""},
    {"type":"In","id":"dev7","x":24,"y":144,"label":""}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev1.in1","to":"dev3.out0"},
    {"from":"dev2.in0","to":"dev1.out0"},
    {"from":"dev5.in0","to":"dev4.out0"},
    {"from":"dev5.in1","to":"dev7.out0"},
    {"from":"dev6.in0","to":"dev5.out0"}
  ],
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
    {"type":"In","id":"dev0","x":16,"y":24,"label":""},
    {"type":"Out","id":"dev1","x":128,"y":40,"label":""},
    {"type":"In","id":"dev2","x":24,"y":64,"label":""},
    {"type":"In","id":"dev3","x":16,"y":104,"label":""},
    {"type":"Out","id":"dev4","x":128,"y":120,"label":""},
    {"type":"In","id":"dev5","x":24,"y":144,"label":""},
    {"type":"Or8","id":"dev6","x":80,"y":40,"label":"Or8"},
    {"type":"Or8","id":"dev7","x":80,"y":120,"label":"Or8"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev6.out0"},
    {"from":"dev4.in0","to":"dev7.out0"},
    {"from":"dev6.in0","to":"dev0.out0"},
    {"from":"dev6.in1","to":"dev2.out0"},
    {"from":"dev7.in0","to":"dev3.out0"},
    {"from":"dev7.in1","to":"dev5.out0"}
  ],
}

// Or8Way
export const Or8WayDevice: Device = {
  name: 'Or8Way',
  height: 400,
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
    {"type":"In","id":"dev4","x":96,"y":56,"label":""},
    {"type":"In","id":"dev5","x":96,"y":160,"label":""},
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

// Mux4Way8
export const Mux4Way8Device: Device = {
  name: 'Mux4Way8',
  height: 350,
  halfPitch: true,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":104,"y":256,"label":"sel1","inPort":{"fill":"#fcf"}},
    {"type":"In","id":"dev1","x":104,"y":216,"label":"sel0","inPort":{"fill":"#fcf"}},
    {"type":"In","id":"dev2","x":104,"y":40,"label":""},
    {"type":"In","id":"dev3","x":104,"y":80,"label":""},
    {"type":"Mux2Way8","id":"dev4","x":176,"y":56,"label":"Mux2Way8"},
    {"type":"In","id":"dev5","x":104,"y":120,"label":""},
    {"type":"In","id":"dev6","x":104,"y":160,"label":""},
    {"type":"Mux2Way8","id":"dev7","x":176,"y":120,"label":"Mux2Way8"},
    {"type":"Mux2Way8","id":"dev8","x":272,"y":88,"label":"Mux2Way8"},
    {"type":"Out","id":"dev9","x":360,"y":96,"label":""}
  ],
  "connectors":[
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev4.in1","to":"dev3.out0"},
    {"from":"dev4.in2","to":"dev1.out0"},
    {"from":"dev7.in0","to":"dev5.out0"},
    {"from":"dev7.in1","to":"dev6.out0"},
    {"from":"dev7.in2","to":"dev1.out0"},
    {"from":"dev8.in0","to":"dev4.out0"},
    {"from":"dev8.in1","to":"dev7.out0"},
    {"from":"dev8.in2","to":"dev0.out0"},
    {"from":"dev9.in0","to":"dev8.out0"}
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
}

// FullAdder
export const FullAdderDevice: Device = {
  name: 'FullAdder',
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
  height: 300,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":32,"y":24,"label":"c"},
    {"type":"In","id":"dev1","x":32,"y":72,"label":"xL"},
    {"type":"In","id":"dev2","x":32,"y":144,"label":"yL"},
    {"type":"In","id":"dev3","x":32,"y":104,"label":"xH"},
    {"type":"In","id":"dev4","x":32,"y":176,"label":"yH"},
    {"type":"Add8","id":"dev5","x":112,"y":112,"label":"Add8"},
    {"type":"Add8","id":"dev6","x":112,"y":56,"label":"Add8"},
    {"type":"Out","id":"dev7","x":224,"y":112,"label":"H"},
    {"type":"Out","id":"dev8","x":224,"y":56,"label":"L"},
    {"type":"Out","id":"dev9","x":224,"y":152,"label":"carry"}
  ],
  "connectors":[
    {"from":"dev5.in0","to":"dev6.out1"},
    {"from":"dev5.in1","to":"dev3.out0"},
    {"from":"dev5.in2","to":"dev4.out0"},
    {"from":"dev6.in0","to":"dev0.out0"},
    {"from":"dev6.in1","to":"dev1.out0"},
    {"from":"dev6.in2","to":"dev2.out0"},
    {"from":"dev7.in0","to":"dev5.out0"},
    {"from":"dev8.in0","to":"dev6.out0"},
    {"from":"dev9.in0","to":"dev5.out1"}
  ],
}

// Inc16
export const Inc16Device: Device = {
  name: 'Inc16',
  height: 300,
  noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":24,"y":24,"label":"L"},
    {"type":"In","id":"dev1","x":24,"y":56,"label":"H"},
    {"type":"Out","id":"dev2","x":272,"y":24,"label":"L"},
    {"type":"Out","id":"dev3","x":272,"y":56,"label":"H"},
    {"type":"BusOut","id":"dev4","x":128,"y":120,"label":"BusOut"},
    {"type":"Add16","id":"dev5","x":184,"y":32,"label":"Add16"},
    {"type":"DC","id":"dev6","x":24,"y":112,"label":"DC"}
  ],
  "connectors":[
    {"from":"dev2.in0","to":"dev5.out0"},
    {"from":"dev3.in0","to":"dev5.out1"},
    {"from":"dev4.in0","to":"dev6.out0"},
    {"from":"dev5.in1","to":"dev0.out0"},
    {"from":"dev5.in2","to":"dev1.out0"},
    {"from":"dev5.in3","to":"dev4.out0"}
  ],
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
  ]
}

// CZero16
export const CZero16Device: Device = {
  name: 'CZero16',
  height: 250,
  noRender: true,
  noToolbox: true,
  "devices":[
    {"type":"In","id":"dev0","x":24,"y":168,"label":"zero"},
    {"type":"NOT","id":"dev1","x":64,"y":168,"label":"NOT"},
    {"type":"In","id":"dev2","x":24,"y":24,"label":"xL"},
    {"type":"In","id":"dev3","x":24,"y":64,"label":"xH"},
    {"type":"BusOut","id":"dev4","x":136,"y":120,"label":"BusOut"},
    {"type":"CZero8","id":"dev5","x":192,"y":24,"label":"CZero8"},
    {"type":"CZero8","id":"dev6","x":192,"y":72,"label":"CZero8"},
    {"type":"Out","id":"dev7","x":280,"y":72,"label":"Out"},
    {"type":"Out","id":"dev8","x":280,"y":24,"label":"Out"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev4.in0","to":"dev1.out0"},
    {"from":"dev4.in1","to":"dev1.out0"},
    {"from":"dev4.in2","to":"dev1.out0"},
    {"from":"dev4.in3","to":"dev1.out0"},
    {"from":"dev4.in4","to":"dev1.out0"},
    {"from":"dev4.in5","to":"dev1.out0"},
    {"from":"dev4.in6","to":"dev1.out0"},
    {"from":"dev4.in7","to":"dev1.out0"},
    {"from":"dev5.in0","to":"dev2.out0"},
    {"from":"dev5.in1","to":"dev4.out0"},
    {"from":"dev6.in0","to":"dev3.out0"},
    {"from":"dev6.in1","to":"dev4.out0"},
    {"from":"dev7.in0","to":"dev6.out0"},
    {"from":"dev8.in0","to":"dev5.out0"}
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
    {"type":"In","id":"dev0","x":24,"y":24,"label":"xL"},
    {"type":"Out","id":"dev1","x":224,"y":40,"label":"Out"},
    {"type":"Out","id":"dev2","x":224,"y":80,"label":"Out"},
    {"type":"CFlip8","id":"dev3","x":120,"y":32,"label":"CFlip8"},
    {"type":"CFlip8","id":"dev4","x":120,"y":80,"label":"CFlip8"},
    {"type":"In","id":"dev5","x":24,"y":72,"label":"xH"},
    {"type":"In","id":"dev6","x":24,"y":128,"label":"flip"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev3.out0"},
    {"from":"dev2.in0","to":"dev4.out0"},
    {"from":"dev3.in0","to":"dev0.out0"},
    {"from":"dev3.in1","to":"dev6.out0"},
    {"from":"dev4.in0","to":"dev5.out0"},
    {"from":"dev4.in1","to":"dev6.out0"}
  ]
}

// CZeroFlip16
export const CZeroFlip16Device: Device = {
  name: 'CZeroFlip16',
  height: 250,
  noRender: true,
  noToolbox: true,
  "devices":[
    {"type":"In","id":"dev0","x":24,"y":64,"label":"xH"},
    {"type":"In","id":"dev1","x":24,"y":104,"label":"zx"},
    {"type":"In","id":"dev2","x":24,"y":144,"label":"nx"},
    {"type":"CZero16","id":"dev3","x":80,"y":32,"label":"CZero16"},
    {"type":"CFlip16","id":"dev4","x":184,"y":40,"label":"CFlip16"},
    {"type":"In","id":"dev5","x":24,"y":24,"label":"xL"},
    {"type":"Out","id":"dev6","x":280,"y":24,"label":"oL"},
    {"type":"Out","id":"dev7","x":280,"y":72,"label":"oH"},
  ],
  "connectors":[
    {"from":"dev3.in0","to":"dev5.out0"},
    {"from":"dev3.in1","to":"dev0.out0"},
    {"from":"dev3.in2","to":"dev1.out0"},
    {"from":"dev4.in0","to":"dev3.out0"},
    {"from":"dev4.in1","to":"dev3.out1"},
    {"from":"dev4.in2","to":"dev2.out0"},
    {"from":"dev6.in0","to":"dev4.out0"},
    {"from":"dev7.in0","to":"dev4.out1"},
  ],
}

// ALU
export const AluDevice: Device = {
  name: 'ALU',
  width: 900,
  height: 500,
  noRender: true,
  "devices":[
    {"type":"CZeroFlip16","id":"dev0","x":96,"y":64,"label":"CZeroFlip16"},
    {"type":"Or8Way","id":"dev1","x":528,"y":264,"label":"Or8Way"},
    {"type":"Mux4Way8","id":"dev2","x":320,"y":272,"label":"Mux4Way8"},
    {"type":"Or8Way","id":"dev3","x":528,"y":296,"label":"Or8Way"},
    {"type":"BusIn","id":"dev4","x":528,"y":352,"label":"BusIn"},
    {"type":"And16","id":"dev5","x":216,"y":104,"label":"And16"},
    {"type":"CZeroFlip16","id":"dev6","x":96,"y":248,"label":"CZeroFlip16"},
    {"type":"In","id":"dev7","x":24,"y":24,"label":"xL"},
    {"type":"In","id":"dev8","x":24,"y":64,"label":"xH"},
    {"type":"In","id":"dev9","x":24,"y":112,"label":"zx"},
    {"type":"In","id":"dev10","x":24,"y":152,"label":"nx"},
    {"type":"In","id":"dev11","x":24,"y":208,"label":"yL"},
    {"type":"In","id":"dev12","x":24,"y":248,"label":"yH"},
    {"type":"In","id":"dev13","x":24,"y":296,"label":"zy"},
    {"type":"In","id":"dev14","x":24,"y":336,"label":"ny"},
    {"type":"In","id":"dev15","x":24,"y":392,"label":"f"},
    {"type":"In","id":"dev16","x":24,"y":440,"label":"no"},
    {"type":"Out","id":"dev17","x":696,"y":88,"label":"oL"},
    {"type":"Out","id":"dev18","x":696,"y":136,"label":"oH"},
    {"type":"Out","id":"dev19","x":696,"y":184,"label":"zr"},
    {"type":"Out","id":"dev20","x":696,"y":232,"label":"ng"},
    {"type":"Mux4Way8","id":"dev21","x":320,"y":160,"label":"Mux4Way8"},
    {"type":"CFlip16","id":"dev22","x":416,"y":248,"label":"CFlip16"},
    {"type":"Add16","id":"dev23","x":200,"y":200,"label":"Add16"},
    {"type":"NOR","id":"dev24","x":576,"y":280,"label":"NOR"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev7.out0"},
    {"from":"dev0.in1","to":"dev8.out0"},
    {"from":"dev0.in2","to":"dev9.out0"},
    {"from":"dev0.in3","to":"dev10.out0"},
    {"from":"dev1.in0","to":"dev22.out0"},
    {"from":"dev2.in0","to":"dev5.out1"},
    {"from":"dev2.in1","to":"dev23.out1"},
    {"from":"dev2.in4","to":"dev15.out0"},
    {"from":"dev3.in0","to":"dev22.out1"},
    {"from":"dev4.in0","to":"dev22.out1"},
    {"from":"dev5.in0","to":"dev0.out0"},
    {"from":"dev5.in1","to":"dev0.out1"},
    {"from":"dev5.in2","to":"dev6.out0"},
    {"from":"dev5.in3","to":"dev6.out1"},
    {"from":"dev6.in0","to":"dev11.out0"},
    {"from":"dev6.in1","to":"dev12.out0"},
    {"from":"dev6.in2","to":"dev13.out0"},
    {"from":"dev6.in3","to":"dev14.out0"},
    {"from":"dev17.in0","to":"dev22.out0"},
    {"from":"dev18.in0","to":"dev22.out1"},
    {"from":"dev19.in0","to":"dev24.out0"},
    {"from":"dev20.in0","to":"dev4.out7"},
    {"from":"dev21.in0","to":"dev5.out0"},
    {"from":"dev21.in1","to":"dev23.out0"},
    {"from":"dev21.in4","to":"dev15.out0"},
    {"from":"dev22.in0","to":"dev21.out0"},
    {"from":"dev22.in1","to":"dev2.out0"},
    {"from":"dev22.in2","to":"dev16.out0"},
    {"from":"dev23.in1","to":"dev0.out0"},
    {"from":"dev23.in2","to":"dev0.out1"},
    {"from":"dev23.in3","to":"dev6.out0"},
    {"from":"dev23.in4","to":"dev6.out1"},
    {"from":"dev24.in0","to":"dev1.out0"},
    {"from":"dev24.in1","to":"dev3.out0"}
  ]
}

// RS-FF
export const RsffDevice: Device = {
  name: 'RS-FF',
  height: 150,
  "devices":[
    {"type":"DC","id":"dev0","x":16,"y":32,"label":"DC"},
    {"type":"NOR","id":"dev1","x":160,"y":16,"label":"NOR"},
    {"type":"Toggle","id":"dev2","x":64,"y":64,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev3","x":64,"y":16,"label":"Toggle","state":{"on":false}},
    {"type":"NOR","id":"dev4","x":160,"y":64,"label":"NOR"},
    {"type":"In","id":"dev5","x":112,"y":16,"label":"R"},
    {"type":"In","id":"dev6","x":112,"y":64,"label":"S"},
    {"type":"LED","id":"dev7","x":256,"y":16,"label":"LED"},
    {"type":"Out","id":"dev8","x":208,"y":16,"label":"Q"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev5.out0"},
    {"from":"dev1.in1","to":"dev4.out0"},
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev0.out0"},
    {"from":"dev4.in0","to":"dev1.out0"},
    {"from":"dev4.in1","to":"dev6.out0"},
    {"from":"dev5.in0","to":"dev3.out0"},
    {"from":"dev6.in0","to":"dev2.out0"},
    {"from":"dev7.in0","to":"dev8.out0"},
    {"from":"dev8.in0","to":"dev1.out0"}
  ],
}

// D-FF
export const DffDevice: Device = {
  name: 'D-FF',
  height: 150,
  "devices":[
    {"type":"DC","id":"dev0","x":16,"y":24,"label":"DC"},
    {"type":"Toggle","id":"dev1","x":64,"y":16,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev2","x":64,"y":64,"label":"Toggle","state":{"on":true}},
    {"type":"In","id":"dev3","x":112,"y":16,"label":"D"},
    {"type":"In","id":"dev4","x":112,"y":64,"label":"CLK"},
    {"type":"NOT","id":"dev5","x":160,"y":16,"label":"NOT"},
    {"type":"LED","id":"dev6","x":384,"y":32,"label":"LED"},
    {"type":"AND","id":"dev7","x":208,"y":16,"label":"AND"},
    {"type":"AND","id":"dev8","x":208,"y":56,"label":"AND"},
    {"type":"RS-FF","id":"dev9","x":256,"y":32,"label":"RS-FF"},
    {"type":"Out","id":"dev10","x":336,"y":32,"label":"Out"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev1.out0"},
    {"from":"dev4.in0","to":"dev2.out0"},
    {"from":"dev5.in0","to":"dev3.out0"},
    {"from":"dev6.in0","to":"dev10.out0"},
    {"from":"dev7.in0","to":"dev5.out0"},
    {"from":"dev7.in1","to":"dev4.out0"},
    {"from":"dev8.in0","to":"dev3.out0"},
    {"from":"dev8.in1","to":"dev4.out0"},
    {"from":"dev9.in0","to":"dev7.out0"},
    {"from":"dev9.in1","to":"dev8.out0"},
    {"from":"dev10.in0","to":"dev9.out0"}
  ],
}

// Bit
export const BitDevice: Device = {
  name: 'Bit',
  height: 200,
  "devices":[
    {"type":"DC","id":"dev0","x":16,"y":32,"label":"DC"},
    {"type":"Toggle","id":"dev1","x":64,"y":16,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev2","x":64,"y":72,"label":"Toggle","state":{"on":true}},
    {"type":"Mux","id":"dev3","x":160,"y":32,"label":"Mux"},
    {"type":"D-FF","id":"dev4","x":240,"y":48,"label":"D-FF"},
    {"type":"Out","id":"dev5","x":320,"y":48,"label":"Out"},
    {"type":"Toggle","id":"dev6","x":64,"y":120,"label":"Toggle","state":{"on":true}},
    {"type":"In","id":"dev7","x":112,"y":16,"label":"in"},
    {"type":"In","id":"dev8","x":112,"y":72,"label":"load"},
    {"type":"In","id":"dev9","x":112,"y":120,"label":"CLK"},
    {"type":"LED","id":"dev10","x":368,"y":48,"label":"LED"}
  ],
  "connectors":[
    {"from":"dev1.in0","to":"dev0.out0"},
    {"from":"dev2.in0","to":"dev0.out0"},
    {"from":"dev3.in0","to":"dev4.out0"},
    {"from":"dev3.in1","to":"dev7.out0"},
    {"from":"dev3.in2","to":"dev8.out0"},
    {"from":"dev4.in0","to":"dev3.out0"},
    {"from":"dev4.in1","to":"dev9.out0"},
    {"from":"dev5.in0","to":"dev4.out0"},
    {"from":"dev6.in0","to":"dev0.out0"},
    {"from":"dev7.in0","to":"dev1.out0"},
    {"from":"dev8.in0","to":"dev2.out0"},
    {"from":"dev9.in0","to":"dev6.out0"},
    {"from":"dev10.in0","to":"dev5.out0"}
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
    {"type":"DC","id":"dev11","x":16,"y":272,"label":"DC"},
    {"type":"Toggle","id":"dev12","x":72,"y":360,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev13","x":72,"y":312,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev14","x":72,"y":24,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev15","x":72,"y":40,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev16","x":72,"y":56,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev17","x":72,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev18","x":72,"y":88,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev19","x":72,"y":104,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev20","x":72,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev21","x":72,"y":136,"label":"Toggle","state":{"on":true}},
    {"type":"LED","id":"dev22","x":528,"y":96,"label":"LED"},
    {"type":"LED","id":"dev23","x":528,"y":128,"label":"LED"},
    {"type":"LED","id":"dev24","x":528,"y":160,"label":"LED"},
    {"type":"LED","id":"dev25","x":528,"y":192,"label":"LED"},
    {"type":"LED","id":"dev26","x":528,"y":224,"label":"LED"},
    {"type":"LED","id":"dev27","x":528,"y":256,"label":"LED"},
    {"type":"LED","id":"dev28","x":528,"y":288,"label":"LED"},
    {"type":"LED","id":"dev29","x":528,"y":320,"label":"LED"},
    {"type":"BusIn","id":"dev30","x":472,"y":184,"label":"BusIn"},
    {"type":"Bit","id":"dev31","x":264,"y":32,"label":"Bit"},
    {"type":"In","id":"dev32","x":120,"y":136,"label":"In"},
    {"type":"BusIn","id":"dev33","x":192,"y":48,"label":"BusIn"},
    {"type":"BusOut","id":"dev34","x":120,"y":48,"label":"BusOut"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev13.out0"},
    {"from":"dev1.in0","to":"dev12.out0"},
    {"from":"dev2.in0","to":"dev33.out1"},
    {"from":"dev2.in1","to":"dev0.out0"},
    {"from":"dev2.in2","to":"dev1.out0"},
    {"from":"dev3.in0","to":"dev33.out2"},
    {"from":"dev3.in1","to":"dev0.out0"},
    {"from":"dev3.in2","to":"dev1.out0"},
    {"from":"dev4.in0","to":"dev33.out3"},
    {"from":"dev4.in1","to":"dev0.out0"},
    {"from":"dev4.in2","to":"dev1.out0"},
    {"from":"dev5.in0","to":"dev33.out4"},
    {"from":"dev5.in1","to":"dev0.out0"},
    {"from":"dev5.in2","to":"dev1.out0"},
    {"from":"dev6.in0","to":"dev33.out5"},
    {"from":"dev6.in1","to":"dev0.out0"},
    {"from":"dev6.in2","to":"dev1.out0"},
    {"from":"dev7.in0","to":"dev33.out6"},
    {"from":"dev7.in1","to":"dev0.out0"},
    {"from":"dev7.in2","to":"dev1.out0"},
    {"from":"dev8.in0","to":"dev33.out7"},
    {"from":"dev8.in1","to":"dev0.out0"},
    {"from":"dev8.in2","to":"dev1.out0"},
    {"from":"dev9.in0","to":"dev31.out0"},
    {"from":"dev9.in1","to":"dev2.out0"},
    {"from":"dev9.in2","to":"dev3.out0"},
    {"from":"dev9.in3","to":"dev4.out0"},
    {"from":"dev9.in4","to":"dev5.out0"},
    {"from":"dev9.in5","to":"dev6.out0"},
    {"from":"dev9.in6","to":"dev7.out0"},
    {"from":"dev9.in7","to":"dev8.out0"},
    {"from":"dev10.in0","to":"dev9.out0"},
    {"from":"dev12.in0","to":"dev11.out0"},
    {"from":"dev13.in0","to":"dev11.out0"},
    {"from":"dev14.in0","to":"dev11.out0"},
    {"from":"dev15.in0","to":"dev11.out0"},
    {"from":"dev16.in0","to":"dev11.out0"},
    {"from":"dev17.in0","to":"dev11.out0"},
    {"from":"dev18.in0","to":"dev11.out0"},
    {"from":"dev19.in0","to":"dev11.out0"},
    {"from":"dev20.in0","to":"dev11.out0"},
    {"from":"dev21.in0","to":"dev11.out0"},
    {"from":"dev22.in0","to":"dev30.out0"},
    {"from":"dev23.in0","to":"dev30.out1"},
    {"from":"dev24.in0","to":"dev30.out2"},
    {"from":"dev25.in0","to":"dev30.out3"},
    {"from":"dev26.in0","to":"dev30.out4"},
    {"from":"dev27.in0","to":"dev30.out5"},
    {"from":"dev28.in0","to":"dev30.out6"},
    {"from":"dev29.in0","to":"dev30.out7"},
    {"from":"dev30.in0","to":"dev10.out0"},
    {"from":"dev31.in0","to":"dev33.out0"},
    {"from":"dev31.in1","to":"dev0.out0"},
    {"from":"dev31.in2","to":"dev1.out0"},
    {"from":"dev32.in0","to":"dev34.out0"},
    {"from":"dev33.in0","to":"dev32.out0"},
    {"from":"dev34.in0","to":"dev14.out0"},
    {"from":"dev34.in1","to":"dev15.out0"},
    {"from":"dev34.in2","to":"dev16.out0"},
    {"from":"dev34.in3","to":"dev17.out0"},
    {"from":"dev34.in4","to":"dev18.out0"},
    {"from":"dev34.in5","to":"dev19.out0"},
    {"from":"dev34.in6","to":"dev20.out0"},
    {"from":"dev34.in7","to":"dev21.out0"}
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
    {"type":"DC","id":"dev3","x":16,"y":272,"label":"DC"},
    {"type":"Toggle","id":"dev4","x":72,"y":344,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev5","x":72,"y":296,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev6","x":72,"y":24,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev7","x":72,"y":40,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev8","x":72,"y":56,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev9","x":72,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev10","x":72,"y":88,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev11","x":72,"y":104,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev12","x":72,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev13","x":72,"y":136,"label":"Toggle","state":{"on":false}},
    {"type":"LED","id":"dev14","x":616,"y":48,"label":"LED"},
    {"type":"LED","id":"dev15","x":616,"y":80,"label":"LED"},
    {"type":"LED","id":"dev16","x":616,"y":112,"label":"LED"},
    {"type":"LED","id":"dev17","x":616,"y":144,"label":"LED"},
    {"type":"LED","id":"dev18","x":616,"y":176,"label":"LED"},
    {"type":"LED","id":"dev19","x":616,"y":208,"label":"LED"},
    {"type":"LED","id":"dev20","x":616,"y":240,"label":"LED"},
    {"type":"LED","id":"dev21","x":616,"y":272,"label":"LED"},
    {"type":"BusIn","id":"dev22","x":560,"y":136,"label":"BusIn"},
    {"type":"In","id":"dev23","x":120,"y":136,"label":"In"},
    {"type":"BusOut","id":"dev24","x":120,"y":48,"label":"BusOut"},
    {"type":"Toggle","id":"dev25","x":72,"y":208,"label":"Toggle","state":{"on":false}},
    {"type":"Register8","id":"dev26","x":304,"y":32,"label":"Register8"},
    {"type":"Register8","id":"dev27","x":304,"y":104,"label":"Register8"},
    {"type":"In","id":"dev28","x":120,"y":208,"label":"adr0"},
    {"type":"Mux2Way8","id":"dev29","x":416,"y":72,"label":"Mux2Way8"},
    {"type":"DMux","id":"dev30","x":176,"y":152,"label":"DMux"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev5.out0"},
    {"from":"dev1.in0","to":"dev4.out0"},
    {"from":"dev2.in0","to":"dev29.out0"},
    {"from":"dev4.in0","to":"dev3.out0"},
    {"from":"dev5.in0","to":"dev3.out0"},
    {"from":"dev6.in0","to":"dev3.out0"},
    {"from":"dev7.in0","to":"dev3.out0"},
    {"from":"dev8.in0","to":"dev3.out0"},
    {"from":"dev9.in0","to":"dev3.out0"},
    {"from":"dev10.in0","to":"dev3.out0"},
    {"from":"dev11.in0","to":"dev3.out0"},
    {"from":"dev12.in0","to":"dev3.out0"},
    {"from":"dev13.in0","to":"dev3.out0"},
    {"from":"dev14.in0","to":"dev22.out0"},
    {"from":"dev15.in0","to":"dev22.out1"},
    {"from":"dev16.in0","to":"dev22.out2"},
    {"from":"dev17.in0","to":"dev22.out3"},
    {"from":"dev18.in0","to":"dev22.out4"},
    {"from":"dev19.in0","to":"dev22.out5"},
    {"from":"dev20.in0","to":"dev22.out6"},
    {"from":"dev21.in0","to":"dev22.out7"},
    {"from":"dev22.in0","to":"dev2.out0"},
    {"from":"dev23.in0","to":"dev24.out0"},
    {"from":"dev24.in0","to":"dev6.out0"},
    {"from":"dev24.in1","to":"dev7.out0"},
    {"from":"dev24.in2","to":"dev8.out0"},
    {"from":"dev24.in3","to":"dev9.out0"},
    {"from":"dev24.in4","to":"dev10.out0"},
    {"from":"dev24.in5","to":"dev11.out0"},
    {"from":"dev24.in6","to":"dev12.out0"},
    {"from":"dev24.in7","to":"dev13.out0"},
    {"from":"dev25.in0","to":"dev3.out0"},
    {"from":"dev26.in0","to":"dev23.out0"},
    {"from":"dev26.in1","to":"dev30.out0"},
    {"from":"dev26.in2","to":"dev1.out0"},
    {"from":"dev27.in0","to":"dev23.out0"},
    {"from":"dev27.in1","to":"dev30.out1"},
    {"from":"dev27.in2","to":"dev1.out0"},
    {"from":"dev28.in0","to":"dev25.out0"},
    {"from":"dev29.in0","to":"dev26.out0"},
    {"from":"dev29.in1","to":"dev27.out0"},
    {"from":"dev29.in2","to":"dev28.out0"},
    {"from":"dev30.in0","to":"dev0.out0"},
    {"from":"dev30.in1","to":"dev28.out0"}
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
    {"type":"DC","id":"dev3","x":16,"y":272,"label":"DC"},
    {"type":"Toggle","id":"dev4","x":72,"y":376,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev5","x":72,"y":328,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev6","x":72,"y":24,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev7","x":72,"y":40,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev8","x":72,"y":56,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev9","x":72,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev10","x":72,"y":88,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev11","x":72,"y":104,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev12","x":72,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev13","x":72,"y":136,"label":"Toggle","state":{"on":false}},
    {"type":"LED","id":"dev14","x":616,"y":48,"label":"LED"},
    {"type":"LED","id":"dev15","x":616,"y":80,"label":"LED"},
    {"type":"LED","id":"dev16","x":616,"y":112,"label":"LED"},
    {"type":"LED","id":"dev17","x":616,"y":144,"label":"LED"},
    {"type":"LED","id":"dev18","x":616,"y":176,"label":"LED"},
    {"type":"LED","id":"dev19","x":616,"y":208,"label":"LED"},
    {"type":"LED","id":"dev20","x":616,"y":240,"label":"LED"},
    {"type":"LED","id":"dev21","x":616,"y":272,"label":"LED"},
    {"type":"BusIn","id":"dev22","x":560,"y":136,"label":"BusIn"},
    {"type":"In","id":"dev23","x":120,"y":136,"label":"In"},
    {"type":"BusOut","id":"dev24","x":120,"y":48,"label":"BusOut"},
    {"type":"Toggle","id":"dev25","x":72,"y":208,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev26","x":120,"y":208,"label":"adr0"},
    {"type":"Mux2Way8","id":"dev27","x":416,"y":72,"label":"Mux2Way8"},
    {"type":"Toggle","id":"dev28","x":72,"y":256,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev29","x":120,"y":256,"label":"adr1"},
    {"type":"RAM2","id":"dev30","x":304,"y":32,"label":"RAM2"},
    {"type":"RAM2","id":"dev31","x":304,"y":112,"label":"RAM2"},
    {"type":"DMux","id":"dev32","x":184,"y":152,"label":"DMux"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev5.out0"},
    {"from":"dev1.in0","to":"dev4.out0"},
    {"from":"dev2.in0","to":"dev27.out0"},
    {"from":"dev4.in0","to":"dev3.out0"},
    {"from":"dev5.in0","to":"dev3.out0"},
    {"from":"dev6.in0","to":"dev3.out0"},
    {"from":"dev7.in0","to":"dev3.out0"},
    {"from":"dev8.in0","to":"dev3.out0"},
    {"from":"dev9.in0","to":"dev3.out0"},
    {"from":"dev10.in0","to":"dev3.out0"},
    {"from":"dev11.in0","to":"dev3.out0"},
    {"from":"dev12.in0","to":"dev3.out0"},
    {"from":"dev13.in0","to":"dev3.out0"},
    {"from":"dev14.in0","to":"dev22.out0"},
    {"from":"dev15.in0","to":"dev22.out1"},
    {"from":"dev16.in0","to":"dev22.out2"},
    {"from":"dev17.in0","to":"dev22.out3"},
    {"from":"dev18.in0","to":"dev22.out4"},
    {"from":"dev19.in0","to":"dev22.out5"},
    {"from":"dev20.in0","to":"dev22.out6"},
    {"from":"dev21.in0","to":"dev22.out7"},
    {"from":"dev22.in0","to":"dev2.out0"},
    {"from":"dev23.in0","to":"dev24.out0"},
    {"from":"dev24.in0","to":"dev6.out0"},
    {"from":"dev24.in1","to":"dev7.out0"},
    {"from":"dev24.in2","to":"dev8.out0"},
    {"from":"dev24.in3","to":"dev9.out0"},
    {"from":"dev24.in4","to":"dev10.out0"},
    {"from":"dev24.in5","to":"dev11.out0"},
    {"from":"dev24.in6","to":"dev12.out0"},
    {"from":"dev24.in7","to":"dev13.out0"},
    {"from":"dev25.in0","to":"dev3.out0"},
    {"from":"dev26.in0","to":"dev25.out0"},
    {"from":"dev27.in0","to":"dev30.out0"},
    {"from":"dev27.in1","to":"dev31.out0"},
    {"from":"dev27.in2","to":"dev29.out0"},
    {"from":"dev28.in0","to":"dev3.out0"},
    {"from":"dev29.in0","to":"dev28.out0"},
    {"from":"dev30.in0","to":"dev23.out0"},
    {"from":"dev30.in1","to":"dev26.out0"},
    {"from":"dev30.in2","to":"dev32.out0"},
    {"from":"dev30.in3","to":"dev1.out0"},
    {"from":"dev31.in0","to":"dev23.out0"},
    {"from":"dev31.in1","to":"dev26.out0"},
    {"from":"dev31.in2","to":"dev32.out1"},
    {"from":"dev31.in3","to":"dev1.out0"},
    {"from":"dev32.in0","to":"dev0.out0"},
    {"from":"dev32.in1","to":"dev29.out0"}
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
    {"type":"DC","id":"dev3","x":16,"y":272,"label":"DC"},
    {"type":"Toggle","id":"dev4","x":72,"y":424,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev5","x":72,"y":376,"label":"Toggle","state":{"on":true}},
    {"type":"LED","id":"dev6","x":616,"y":48,"label":"LED"},
    {"type":"LED","id":"dev7","x":616,"y":80,"label":"LED"},
    {"type":"LED","id":"dev8","x":616,"y":112,"label":"LED"},
    {"type":"LED","id":"dev9","x":616,"y":144,"label":"LED"},
    {"type":"LED","id":"dev10","x":616,"y":176,"label":"LED"},
    {"type":"LED","id":"dev11","x":616,"y":208,"label":"LED"},
    {"type":"LED","id":"dev12","x":616,"y":240,"label":"LED"},
    {"type":"LED","id":"dev13","x":616,"y":272,"label":"LED"},
    {"type":"BusIn","id":"dev14","x":560,"y":136,"label":"BusIn"},
    {"type":"In","id":"dev15","x":120,"y":136,"label":"In"},
    {"type":"BusOut","id":"dev16","x":120,"y":48,"label":"BusOut"},
    {"type":"Toggle","id":"dev17","x":72,"y":208,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev18","x":120,"y":208,"label":"adr0"},
    {"type":"Mux2Way8","id":"dev19","x":416,"y":72,"label":"Mux2Way8"},
    {"type":"Toggle","id":"dev20","x":72,"y":256,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev21","x":120,"y":256,"label":"adr1"},
    {"type":"Toggle","id":"dev22","x":72,"y":304,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev23","x":120,"y":304,"label":"adr2"},
    {"type":"RAM4","id":"dev24","x":304,"y":40,"label":"RAM4"},
    {"type":"RAM4","id":"dev25","x":304,"y":136,"label":"RAM4"},
    {"type":"Toggle","id":"dev26","x":72,"y":24,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev27","x":72,"y":40,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev28","x":72,"y":56,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev29","x":72,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev30","x":72,"y":88,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev31","x":72,"y":104,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev32","x":72,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev33","x":72,"y":136,"label":"Toggle","state":{"on":false}},
    {"type":"DMux","id":"dev34","x":184,"y":312,"label":"DMux"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev5.out0"},
    {"from":"dev1.in0","to":"dev4.out0"},
    {"from":"dev2.in0","to":"dev19.out0"},
    {"from":"dev4.in0","to":"dev3.out0"},
    {"from":"dev5.in0","to":"dev3.out0"},
    {"from":"dev6.in0","to":"dev14.out0"},
    {"from":"dev7.in0","to":"dev14.out1"},
    {"from":"dev8.in0","to":"dev14.out2"},
    {"from":"dev9.in0","to":"dev14.out3"},
    {"from":"dev10.in0","to":"dev14.out4"},
    {"from":"dev11.in0","to":"dev14.out5"},
    {"from":"dev12.in0","to":"dev14.out6"},
    {"from":"dev13.in0","to":"dev14.out7"},
    {"from":"dev14.in0","to":"dev2.out0"},
    {"from":"dev15.in0","to":"dev16.out0"},
    {"from":"dev16.in0","to":"dev26.out0"},
    {"from":"dev16.in1","to":"dev27.out0"},
    {"from":"dev16.in2","to":"dev28.out0"},
    {"from":"dev16.in3","to":"dev29.out0"},
    {"from":"dev16.in4","to":"dev30.out0"},
    {"from":"dev16.in5","to":"dev31.out0"},
    {"from":"dev16.in6","to":"dev32.out0"},
    {"from":"dev16.in7","to":"dev33.out0"},
    {"from":"dev17.in0","to":"dev3.out0"},
    {"from":"dev18.in0","to":"dev17.out0"},
    {"from":"dev19.in0","to":"dev24.out0"},
    {"from":"dev19.in1","to":"dev25.out0"},
    {"from":"dev19.in2","to":"dev23.out0"},
    {"from":"dev20.in0","to":"dev3.out0"},
    {"from":"dev21.in0","to":"dev20.out0"},
    {"from":"dev22.in0","to":"dev3.out0"},
    {"from":"dev23.in0","to":"dev22.out0"},
    {"from":"dev24.in0","to":"dev15.out0"},
    {"from":"dev24.in1","to":"dev18.out0"},
    {"from":"dev24.in2","to":"dev21.out0"},
    {"from":"dev24.in3","to":"dev34.out0"},
    {"from":"dev24.in4","to":"dev1.out0"},
    {"from":"dev25.in0","to":"dev15.out0"},
    {"from":"dev25.in1","to":"dev18.out0"},
    {"from":"dev25.in2","to":"dev21.out0"},
    {"from":"dev25.in3","to":"dev34.out1"},
    {"from":"dev25.in4","to":"dev1.out0"},
    {"from":"dev26.in0","to":"dev3.out0"},
    {"from":"dev27.in0","to":"dev3.out0"},
    {"from":"dev28.in0","to":"dev3.out0"},
    {"from":"dev29.in0","to":"dev3.out0"},
    {"from":"dev30.in0","to":"dev3.out0"},
    {"from":"dev31.in0","to":"dev3.out0"},
    {"from":"dev32.in0","to":"dev3.out0"},
    {"from":"dev33.in0","to":"dev3.out0"},
    {"from":"dev34.in0","to":"dev0.out0"},
    {"from":"dev34.in1","to":"dev23.out0"}
  ]
}

export const RAM16Device: Device = {
  name: 'RAM16',
  width:800,
  height:600,
  halfPitch: true,
  // noRender: true,
  "devices":[
    {"type":"In","id":"dev0","x":120,"y":408,"label":"load"},
    {"type":"In","id":"dev1","x":120,"y":456,"label":"CLK"},
    {"type":"Out","id":"dev2","x":504,"y":160,"label":"Out"},
    {"type":"DC","id":"dev3","x":16,"y":272,"label":"DC"},
    {"type":"Toggle","id":"dev4","x":72,"y":456,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev5","x":72,"y":408,"label":"Toggle","state":{"on":true}},
    {"type":"LED","id":"dev6","x":616,"y":48,"label":"LED"},
    {"type":"LED","id":"dev7","x":616,"y":80,"label":"LED"},
    {"type":"LED","id":"dev8","x":616,"y":112,"label":"LED"},
    {"type":"LED","id":"dev9","x":616,"y":144,"label":"LED"},
    {"type":"LED","id":"dev10","x":616,"y":176,"label":"LED"},
    {"type":"LED","id":"dev11","x":616,"y":208,"label":"LED"},
    {"type":"LED","id":"dev12","x":616,"y":240,"label":"LED"},
    {"type":"LED","id":"dev13","x":616,"y":272,"label":"LED"},
    {"type":"BusIn","id":"dev14","x":560,"y":136,"label":"BusIn"},
    {"type":"In","id":"dev15","x":120,"y":136,"label":"In"},
    {"type":"BusOut","id":"dev16","x":120,"y":48,"label":"BusOut"},
    {"type":"Toggle","id":"dev17","x":72,"y":248,"label":"Toggle","state":{"on":false}},
    {"type":"Mux2Way8","id":"dev18","x":416,"y":72,"label":"Mux2Way8"},
    {"type":"Toggle","id":"dev19","x":72,"y":296,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev20","x":72,"y":344,"label":"Toggle","state":{"on":false}},
    {"type":"DMux","id":"dev21","x":184,"y":312,"label":"DMux"},
    {"type":"Toggle","id":"dev22","x":72,"y":24,"label":"Toggle","state":{"on":true}},
    {"type":"Toggle","id":"dev23","x":72,"y":40,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev24","x":72,"y":56,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev25","x":72,"y":72,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev26","x":72,"y":88,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev27","x":72,"y":104,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev28","x":72,"y":120,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev29","x":72,"y":136,"label":"Toggle","state":{"on":false}},
    {"type":"Toggle","id":"dev30","x":72,"y":200,"label":"Toggle","state":{"on":false}},
    {"type":"In","id":"dev31","x":120,"y":344,"label":"adr3"},
    {"type":"In","id":"dev32","x":120,"y":296,"label":"adr2"},
    {"type":"In","id":"dev33","x":120,"y":248,"label":"adr1"},
    {"type":"In","id":"dev34","x":120,"y":200,"label":"adr0"},
    {"type":"RAM8","id":"dev35","x":304,"y":152,"label":"RAM8"},
    {"type":"RAM8","id":"dev36","x":304,"y":32,"label":"RAM8"}
  ],
  "connectors":[
    {"from":"dev0.in0","to":"dev5.out0"},
    {"from":"dev1.in0","to":"dev4.out0"},
    {"from":"dev2.in0","to":"dev18.out0"},
    {"from":"dev4.in0","to":"dev3.out0"},
    {"from":"dev5.in0","to":"dev3.out0"},
    {"from":"dev6.in0","to":"dev14.out0"},
    {"from":"dev7.in0","to":"dev14.out1"},
    {"from":"dev8.in0","to":"dev14.out2"},
    {"from":"dev9.in0","to":"dev14.out3"},
    {"from":"dev10.in0","to":"dev14.out4"},
    {"from":"dev11.in0","to":"dev14.out5"},
    {"from":"dev12.in0","to":"dev14.out6"},
    {"from":"dev13.in0","to":"dev14.out7"},
    {"from":"dev14.in0","to":"dev2.out0"},
    {"from":"dev15.in0","to":"dev16.out0"},
    {"from":"dev16.in0","to":"dev22.out0"},
    {"from":"dev16.in1","to":"dev23.out0"},
    {"from":"dev16.in2","to":"dev24.out0"},
    {"from":"dev16.in3","to":"dev25.out0"},
    {"from":"dev16.in4","to":"dev26.out0"},
    {"from":"dev16.in5","to":"dev27.out0"},
    {"from":"dev16.in6","to":"dev28.out0"},
    {"from":"dev16.in7","to":"dev29.out0"},
    {"from":"dev17.in0","to":"dev3.out0"},
    {"from":"dev18.in0","to":"dev36.out0"},
    {"from":"dev18.in1","to":"dev35.out0"},
    {"from":"dev18.in2","to":"dev31.out0"},
    {"from":"dev19.in0","to":"dev3.out0"},
    {"from":"dev20.in0","to":"dev3.out0"},
    {"from":"dev21.in0","to":"dev0.out0"},
    {"from":"dev21.in1","to":"dev31.out0"},
    {"from":"dev22.in0","to":"dev3.out0"},
    {"from":"dev23.in0","to":"dev3.out0"},
    {"from":"dev24.in0","to":"dev3.out0"},
    {"from":"dev25.in0","to":"dev3.out0"},
    {"from":"dev26.in0","to":"dev3.out0"},
    {"from":"dev27.in0","to":"dev3.out0"},
    {"from":"dev28.in0","to":"dev3.out0"},
    {"from":"dev29.in0","to":"dev3.out0"},
    {"from":"dev30.in0","to":"dev3.out0"},
    {"from":"dev31.in0","to":"dev20.out0"},
    {"from":"dev32.in0","to":"dev19.out0"},
    {"from":"dev33.in0","to":"dev17.out0"},
    {"from":"dev34.in0","to":"dev30.out0"},
    {"from":"dev35.in0","to":"dev15.out0"},
    {"from":"dev35.in1","to":"dev34.out0"},
    {"from":"dev35.in2","to":"dev33.out0"},
    {"from":"dev35.in3","to":"dev32.out0"},
    {"from":"dev35.in4","to":"dev21.out1"},
    {"from":"dev35.in5","to":"dev1.out0"},
    {"from":"dev36.in0","to":"dev15.out0"},
    {"from":"dev36.in1","to":"dev34.out0"},
    {"from":"dev36.in2","to":"dev33.out0"},
    {"from":"dev36.in3","to":"dev32.out0"},
    {"from":"dev36.in4","to":"dev21.out0"},
    {"from":"dev36.in5","to":"dev1.out0"}
  ]
}
