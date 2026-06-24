import React, { FC, useEffect, useState } from 'react'
import { Box, Color, render, Text } from 'ink'
import ProgressBar from 'ink-progress-bar'

const App: FC = () => {
  const [percent, setPercent] = useState(0.1)

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((currentPercent) => {
        if (currentPercent >= 1) {
          return 0.1
        }

        return Number((currentPercent + 0.1).toFixed(2))
      })
    }, 200)

    return () => {
      clearInterval(timer)
    }
  }, [])

  return (
    <Box flexDirection="column">
      <Text>ink-progress-bar demo</Text>
      <Text>percent 范围 0-1</Text>
      <Text> </Text>
      <Color blue>
        <ProgressBar percent={percent} />
      </Color>
      <Text> </Text>
      <Text>当前进度：{Math.round(percent * 100)}%</Text>
    </Box>
  )
}

render(<App />)
