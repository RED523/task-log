import { useState, useEffect } from 'react'
import { Modal, Form, Input } from 'antd'
import type { Demand } from '../types'

function generateId(): string {
  return `demand_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

interface AddDemandModalProps {
  open: boolean
  onConfirm: (demand: Demand) => void
  onCancel: () => void
}

function AddDemandModal({ open, onConfirm, onCancel }: AddDemandModalProps) {
  const [form] = Form.useForm()
  const [confirmLoading, setConfirmLoading] = useState(false)

  useEffect(() => {
    if (open) {
      form.resetFields()
    }
  }, [open, form])

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      setConfirmLoading(true)
      const demand: Demand = {
        id: generateId(),
        name: values.name?.trim() || '',
        branchName: values.branchName?.trim() || '',
        progress: values.progress?.trim() || '未开始',
        tb: values.tb?.trim() || '',
        prd: values.prd?.trim() || '',
        createdAt: Date.now(),
      }
      onConfirm(demand)
    } catch {
      // 表单校验失败
    } finally {
      setConfirmLoading(false)
    }
  }

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  return (
    <Modal
      title="添加需求"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={confirmLoading}
      okText="确认"
      cancelText="取消"
      destroyOnClose
      width={420}
      styles={{
        body: { paddingTop: 24 },
      }}
    >
      <Form
        form={form}
        layout="horizontal"
        labelAlign="right"
        labelCol={{ flex: '85px', style: { textAlign: 'right' } }}
        wrapperCol={{ flex: 1 }}
        initialValues={{
          name: '',
          branchName: '',
          progress: '未开始',
          tb: '',
          prd: '',
        }}
      >
        <Form.Item
          label="需求名称"
          name="name"
          rules={[{ required: true, message: '请输入需求名称' }]}
        >
          <Input placeholder="请输入..." />
        </Form.Item>
        <Form.Item label="分支名称" name="branchName">
          <Input placeholder="请输入..." />
        </Form.Item>
        <Form.Item label="进度" name="progress">
          <Input placeholder="请输入..." />
        </Form.Item>
        <Form.Item label="TB" name="tb">
          <Input placeholder="请输入..." />
        </Form.Item>
        <Form.Item label="PRD" name="prd">
          <Input placeholder="请输入..." />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddDemandModal
