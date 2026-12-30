"use client"

import * as React from "react";
import { motion } from "framer-motion";

export default function MyComponent() {
  return (
    <div
      className="flex items-center justify-center h-screen flex-col"
    >
      <div>
        <motion.div initial={{ rotate: -360 }} animate={{ rotate: 0 }} transition={{ duration: 5 }}
          className="box"
          style={{
            width: 80,
            height: 80,
            background: '#ff6d6d',
            borderRadius: 8,
          }}
        />
      </div>
      <div className="mt-5">
        <div
          className="box"
          style={{
            width: 80,
            height: 80,
            background: '#ff6d6d',
            borderRadius: 8,
          }}
        />
      </div>
    </div>
  )
}