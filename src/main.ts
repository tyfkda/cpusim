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
  BitDevice,
  Register8Device,
  RAM2Device,
  RAM4Device,
  RAM8Device,
  RAM16Device,
} from './device'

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
  BitDevice,
  Register8Device,
  RAM2Device,
  RAM4Device,
  RAM8Device,
  RAM16Device,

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
