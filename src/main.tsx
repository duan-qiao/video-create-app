import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#0f766e',
          borderRadius: 18,
          colorBgBase: '#f3f6ee',
          colorTextBase: '#0f172a',
          fontFamily:
            '"Avenir Next", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
        },
        components: {
          Button: {
            controlHeight: 42,
            fontWeight: 500,
          },
          Card: {
            borderRadiusLG: 24,
          },
        },
      }}
    >
      <App />
    </ConfigProvider>
  </StrictMode>,
)
