import { useState, useEffect, useCallback } from 'react'
import { Button, Card, ConfigProvider, message } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import DemandCard from './components/DemandCard'
import AddDemandModal from './components/AddDemandModal'
import { useStorage } from './hooks/useStorage'
import type { Demand } from './types'

const theme = {
  token: {
    colorPrimary: '#1677ff',
    borderRadius: 8,
  },
}

function App() {
  const [demands, setDemands] = useState<Demand[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const { getDemands, saveDemands } = useStorage()

  const loadDemands = useCallback(async () => {
    const data = await getDemands()
    setDemands(data)
  }, [getDemands])

  useEffect(() => {
    loadDemands()
  }, [loadDemands])

  const handleAddDemand = (demand: Demand) => {
    const newDemands = [demand, ...demands]
    setDemands(newDemands)
    saveDemands(newDemands)
    setModalOpen(false)
    message.success('添加成功')
  }

  const handleUpdateDemandProgress = (id: string, progress: string) => {
    const newDemands = demands.map((d) =>
      d.id === id ? { ...d, progress } : d
    )
    setDemands(newDemands)
    saveDemands(newDemands)
    message.success('更新成功')
  }

  const handleUpdateDemandName = (id: string, name: string) => {
    const newDemands = demands.map((d) =>
      d.id === id ? { ...d, name } : d
    )
    setDemands(newDemands)
    saveDemands(newDemands)
    message.success('更新成功')
  }

  const handleUpdateDemandBranchName = (id: string, branchName: string) => {
    const newDemands = demands.map((d) =>
      d.id === id ? { ...d, branchName } : d
    )
    setDemands(newDemands)
    saveDemands(newDemands)
    message.success('更新成功')
  }

  const handleUpdateDemandTb = (id: string, tb: string) => {
    const newDemands = demands.map((d) =>
      d.id === id ? { ...d, tb } : d
    )
    setDemands(newDemands)
    saveDemands(newDemands)
    message.success('更新成功')
  }

  const handleUpdateDemandPrd = (id: string, prd: string) => {
    const newDemands = demands.map((d) =>
      d.id === id ? { ...d, prd } : d
    )
    setDemands(newDemands)
    saveDemands(newDemands)
    message.success('更新成功')
  }

  const handleDeleteDemand = (id: string) => {
    const newDemands = demands.filter((d) => d.id !== id)
    setDemands(newDemands)
    saveDemands(newDemands)
    message.success('删除成功')
  }

  return (
    <ConfigProvider theme={theme}>
      <div className="app">
        <Card
          className="demand-list-card"
          styles={{
            body: { padding: '12px 16px' },
          }}
        >
          <div className="demand-list-header">
            <h2 className="demand-list-title">需求列表</h2>
            <Button
              type="primary"
              shape="circle"
              icon={<PlusOutlined />}
              onClick={() => setModalOpen(true)}
              aria-label="添加新需求"
            />
          </div>
          <div className="demand-list">
            {demands.length === 0 ? (
              <div className="demand-empty">暂无需求，点击右上角添加</div>
            ) : (
              demands.map((demand) => (
                <DemandCard
                  key={demand.id}
                  demand={demand}
                  onNameChange={(name) =>
                    handleUpdateDemandName(demand.id, name)
                  }
                  onProgressChange={(progress) =>
                    handleUpdateDemandProgress(demand.id, progress)
                  }
                  onBranchNameChange={(branchName) =>
                    handleUpdateDemandBranchName(demand.id, branchName)
                  }
                  onTbChange={(tb) => handleUpdateDemandTb(demand.id, tb)}
                  onPrdChange={(prd) => handleUpdateDemandPrd(demand.id, prd)}
                  onDelete={() => handleDeleteDemand(demand.id)}
                />
              ))
            )}
          </div>
        </Card>
      </div>
      <AddDemandModal
        open={modalOpen}
        onConfirm={handleAddDemand}
        onCancel={() => setModalOpen(false)}
      />
    </ConfigProvider>
  )
}

export default App
