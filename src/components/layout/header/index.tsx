'use client'

import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Container } from '@/components/layout'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown'
import { ConfigIcon } from '@/media/icons/config'
import { LogoIcon } from '@/media/icons/logo'

export const Header = () => {
  const [statusItem, setStatusItem] = useState({
    celsius: true,
    fahrenheit: false,
    kmh: true,
    mph: false,
    mm: true,
    in: false,
  })

  const units = [
    {
      label: 'Temperature',
      items: [
        {
          label: 'Celsius',
          state: statusItem.celsius,
          onCheckedChange: () =>
            setStatusItem({
              ...statusItem,
              celsius: !statusItem.celsius,
              fahrenheit: false,
            }),
        },
        {
          label: 'Fahrenheit',
          state: statusItem.fahrenheit,
          onCheckedChange: () =>
            setStatusItem({
              ...statusItem,
              fahrenheit: !statusItem.fahrenheit,
              celsius: false,
            }),
        },
      ],
    },
    {
      label: 'Wind Speed',
      items: [
        {
          label: 'km/h',
          state: statusItem.kmh,
          onCheckedChange: () => {
            setStatusItem({ ...statusItem, kmh: !statusItem.kmh, mph: false })
          },
        },
        {
          label: 'mph',
          state: statusItem.mph,
          onCheckedChange: () => {
            setStatusItem({ ...statusItem, mph: !statusItem.mph, kmh: false })
          },
        },
      ],
    },
    {
      label: 'Precipitation',
      items: [
        {
          label: 'Millimeters (mm)',
          state: statusItem.mm,
          onCheckedChange: () => {
            setStatusItem({ ...statusItem, mm: !statusItem.mm, in: false })
          },
        },
        {
          label: 'Inches (in)',
          state: statusItem.in,
          onCheckedChange: () => {
            setStatusItem({ ...statusItem, in: !statusItem.in, mm: false })
          },
        },
      ],
    },
  ]

  return (
    <header className="mt-12">
      <Container>
        <div className="flex items-center justify-between">
          <LogoIcon />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="group flex gap-1 border-4 border-neutral-900 text-neutral-0 rounded-xl py-5  data-[state=open]:shadow-[0_0_0_2px_white] ">
                <ConfigIcon className="mr-1" />
                Units
                <ChevronDown className="w-4 h-4 group-data-[state=open]:rotate-180 duration-200" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-neutral-800 text-neutral-0 border border-neutral-600 w-42"
            >
              <DropdownMenuLabel className="border border-neutral-0 rounded-md">
                Switch to Imperial
              </DropdownMenuLabel>
              {units.map((unit) => (
                <>
                  <DropdownMenuLabel className="text-neutral-300 text-xs">
                    {unit.label}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-neutral-600" />
                  {unit.items.map((item) => (
                    <DropdownMenuCheckboxItem
                      key={item.label}
                      checked={item.state}
                      onCheckedChange={item.onCheckedChange}
                      className="justify-start pl-2 bg-neutral-800 data-[state=checked]:bg-neutral-700 hover:bg-neutral-700"
                    >
                      {item.label}
                    </DropdownMenuCheckboxItem>
                  ))}
                </>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Container>
    </header>
  )
}
