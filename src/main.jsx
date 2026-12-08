import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from 'antd'
import Rotas from './routes/Rotas'
import AntContext from './contexts/AntContext'
import { QueryClientProvider } from '@tanstack/react-query'
import { QUERYCLIENT } from './services'
import ProviderGeral from './contexts/ProviderGeral'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProviderGeral>
      <QueryClientProvider client={QUERYCLIENT}>
        <AntContext>
          <App>
            <Rotas/>
          </App>
        </AntContext>
      </QueryClientProvider>
    </ProviderGeral>
  </StrictMode>,
)
