"use client"

import { useState } from "react"
import chevronDownIcon from "../assets/chevron.svg"

interface AccordionProps {
  title: string
  content: string | undefined // make content optional to handle undefined values
}

export default function Accordion({ title, content }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-secondary transition-colors"
      >
        <h3 className="font-semibold text-foreground">{title}</h3>
        <img
          src={chevronDownIcon || "/placeholder.svg"}
          alt="toggle"
          className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && content && <div className="px-4 py-3 bg-secondary text-foreground">{content}</div>}
    </div>
  )
}