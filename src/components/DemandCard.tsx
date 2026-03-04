import { useState, useCallback } from 'react'
import { Card, Input } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import type { Demand } from '../types'
import { PROGRESS_STATUS_COLORS } from '../config'

interface DemandCardProps {
  demand: Demand
  onNameChange: (name: string) => void
  onProgressChange: (progress: string) => void
  onBranchNameChange: (branchName: string) => void
  onTbChange: (tb: string) => void
  onPrdChange: (prd: string) => void
  onDelete: () => void
}

function DemandCard({
  demand,
  onNameChange,
  onProgressChange,
  onBranchNameChange,
  onTbChange,
  onPrdChange,
  onDelete,
}: DemandCardProps) {
  const [editingName, setEditingName] = useState(false)
  const [nameValue, setNameValue] = useState(demand.name)
  const [editingProgress, setEditingProgress] = useState(false)
  const [progressValue, setProgressValue] = useState(demand.progress)
  const [editingBranchName, setEditingBranchName] = useState(false)
  const [branchNameValue, setBranchNameValue] = useState(demand.branchName ?? '')
  const [editingTb, setEditingTb] = useState(false)
  const [tbValue, setTbValue] = useState(demand.tb ?? '')
  const [editingPrd, setEditingPrd] = useState(false)
  const [prdValue, setPrdValue] = useState(demand.prd ?? '')

  const handleNameBlur = useCallback(() => {
    setEditingName(false)
    const trimmed = nameValue.trim()
    if (trimmed !== demand.name) {
      onNameChange(trimmed || demand.name)
    } else if (!trimmed) {
      setNameValue(demand.name)
    }
  }, [nameValue, demand.name, onNameChange])

  const handleNameKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur()
    }
  }

  const handleProgressBlur = useCallback(() => {
    setEditingProgress(false)
    const trimmed = progressValue.trim()
    if (trimmed !== demand.progress) {
      onProgressChange(trimmed || '未开始')
    } else if (!trimmed) {
      setProgressValue(demand.progress)
    }
  }, [progressValue, demand.progress, onProgressChange])

  const handleProgressKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur()
    }
  }

  const handleBranchNameBlur = useCallback(() => {
    setEditingBranchName(false)
    const trimmed = branchNameValue.trim()
    const current = demand.branchName ?? ''
    if (trimmed !== current) {
      onBranchNameChange(trimmed)
    } else {
      setBranchNameValue(demand.branchName ?? '')
    }
  }, [branchNameValue, demand.branchName, onBranchNameChange])

  const handleBranchNameKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur()
    }
  }

  const handleTbBlur = useCallback(() => {
    setEditingTb(false)
    const trimmed = tbValue.trim()
    const current = demand.tb ?? ''
    if (trimmed !== current) {
      onTbChange(trimmed)
    } else {
      setTbValue(demand.tb ?? '')
    }
  }, [tbValue, demand.tb, onTbChange])

  const handleTbKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur()
    }
  }

  const handlePrdBlur = useCallback(() => {
    setEditingPrd(false)
    const trimmed = prdValue.trim()
    const current = demand.prd ?? ''
    if (trimmed !== current) {
      onPrdChange(trimmed)
    } else {
      setPrdValue(demand.prd ?? '')
    }
  }, [prdValue, demand.prd, onPrdChange])

  const handlePrdKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur()
    }
  }

  return (
    <Card size="small" className="demand-card">
      <div className="demand-card-inner">
        <div className="demand-field">
          <span className="demand-field-label">名称:</span>
          {editingName ? (
            <Input
              size="small"
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              onBlur={handleNameBlur}
              onKeyDown={handleNameKeyDown}
              autoFocus
              className="demand-name-input"
            />
          ) : (
            <span
              className="demand-field-value demand-field-editable"
              onClick={() => setEditingName(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setEditingName(true)}
            >
              {demand.name || '未命名'}
            </span>
          )}
        </div>
        <div className="demand-field">
          <span className="demand-field-label">进度:</span>
          {editingProgress ? (
            <Input
              size="small"
              value={progressValue}
              onChange={(e) => setProgressValue(e.target.value)}
              onBlur={handleProgressBlur}
              onKeyDown={handleProgressKeyDown}
              autoFocus
              className="demand-progress-input"
            />
          ) : (
            <span
              className="demand-field-value demand-field-editable"
              onClick={() => setEditingProgress(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setEditingProgress(true)}
              style={
                demand.progress && PROGRESS_STATUS_COLORS[demand.progress]
                  ? { color: PROGRESS_STATUS_COLORS[demand.progress] }
                  : undefined
              }
            >
              {demand.progress || '未开始'}
            </span>
          )}
        </div>
        <div className="demand-field">
          <span className="demand-field-label">分支名称:</span>
          {editingBranchName ? (
            <Input
              size="small"
              value={branchNameValue}
              onChange={(e) => setBranchNameValue(e.target.value)}
              onBlur={handleBranchNameBlur}
              onKeyDown={handleBranchNameKeyDown}
              autoFocus
              className="demand-branch-name-input"
            />
          ) : (
            <span
              className="demand-field-value demand-field-editable"
              onClick={() => setEditingBranchName(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === 'Enter' && setEditingBranchName(true)
              }
            >
              {demand.branchName || '未填写'}
            </span>
          )}
        </div>
        <div className="demand-field">
          <span className="demand-field-label">TB:</span>
          {editingTb ? (
            <Input
              size="small"
              value={tbValue}
              onChange={(e) => setTbValue(e.target.value)}
              onBlur={handleTbBlur}
              onKeyDown={handleTbKeyDown}
              autoFocus
              className="demand-tb-input"
            />
          ) : (
            <span
              className="demand-field-value demand-field-editable"
              onClick={() => setEditingTb(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setEditingTb(true)}
            >
              {demand.tb || '未填写'}
            </span>
          )}
        </div>
        <div className="demand-field">
          <span className="demand-field-label">PRD:</span>
          {editingPrd ? (
            <Input
              size="small"
              value={prdValue}
              onChange={(e) => setPrdValue(e.target.value)}
              onBlur={handlePrdBlur}
              onKeyDown={handlePrdKeyDown}
              autoFocus
              className="demand-prd-input"
            />
          ) : (
            <span
              className="demand-field-value demand-field-editable"
              onClick={() => setEditingPrd(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setEditingPrd(true)}
            >
              {demand.prd || '未填写'}
            </span>
          )}
        </div>
        <button
          type="button"
          className="demand-card-delete"
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          aria-label="删除"
        >
          <DeleteOutlined />
        </button>
      </div>
    </Card>
  )
}

export default DemandCard
