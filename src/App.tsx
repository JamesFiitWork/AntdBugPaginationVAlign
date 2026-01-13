import { useState } from 'react'
import { ConfigProvider, Pagination, Slider } from 'antd'
import './App.css'

function App() {
  const [fontSize, setFontSize] = useState(14)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <ConfigProvider
        theme={{
          token: {
            fontSize,
          },
        }}
      >
        <Pagination
          size="small"
          total={100}
          pageSize={10}
          showSizeChanger
          showTotal={(total) => `共 ${total} 条`}
        />
      </ConfigProvider>
      <Slider
        value={fontSize}
        onChange={setFontSize}
        min={10}
        max={48}
        style={{ width: 300 }}
      />
    </div>
  )
}

export default App
