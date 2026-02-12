import { useState, useCallback } from 'react'
import { Card, Input, message } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import type { Demand } from '../types'

interface DemandCardProps {
  demand: Demand
  onProgressChange: (progress: string) => void
  onDelete: () => void
}

function isUrl(str: string): boolean {
  return /^https?:\/\//i.test(str.trim())
}

function CopyableField({
  label,
  value,
  onCopy,
}: {
  label: string
  value: string
  onCopy: () => void
}) {
  if (!value) return null
  return (
    <div className="demand-field">
      <span className="demand-field-label">{label}:</span>
      <span
        className="demand-field-value demand-field-copyable"
        onClick={onCopy}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onCopy()}
      >
        {value.length > 40 ? `${value.slice(0, 40)}...` : value}
      </span>
    </div>
  )
}

function LinkField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  if (!value) return null
  const canOpen = isUrl(value)

  const handleClick = () => {
    if (canOpen) {
      chrome.tabs.create({ url: value })
    }
  }

  return (
    <div className="demand-field">
      <span className="demand-field-label">{label}:</span>
      <span
        className={`demand-field-value ${canOpen ? 'demand-field-link' : ''}`}
        onClick={canOpen ? handleClick : undefined}
        role={canOpen ? 'button' : undefined}
        tabIndex={canOpen ? 0 : undefined}
        onKeyDown={
          canOpen ? (e) => e.key === 'Enter' && handleClick() : undefined
        }
      >
        {value}
      </span>
    </div>
  )
}

function DemandCard({ demand, onProgressChange, onDelete }: DemandCardProps) {
  const [editingProgress, setEditingProgress] = useState(false)
  const [progressValue, setProgressValue] = useState(demand.progress)

  const handleCopyName = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(demand.name)
      message.success('已复制到剪贴板')
    } catch {
      message.error('复制失败')
    }
  }, [demand.name])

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

  return (
    <Card size="small" className="demand-card">
      <div className="demand-card-inner">
        <CopyableField label="名称" value={demand.name} onCopy={handleCopyName} />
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
            >
              {demand.progress || '未开始'}
            </span>
          )}
        </div>
        <LinkField label="分支名称" value={demand.branchName} />
        <LinkField label="TB" value={demand.tb} />
        <LinkField label="PRD" value={demand.prd} />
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
