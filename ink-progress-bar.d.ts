declare module 'ink-progress-bar' {
  import React from 'react'

  export type InkProgressBarProps = {
    character?: string
    percent?: number
    left?: number
    right?: number
    columns?: number
    rightPad?: boolean
  }

  const InkProgressBar: React.ComponentType<InkProgressBarProps>

  export default InkProgressBar
}
