export const APP_NAME = 'Askwell'

export type Project = {
  id: string
  name: string
  ownerId: string
  publicKey: string
  config: WidgetConfig
  createdAt: Date
  updatedAt: Date
}

export type WidgetConfig = {
  primaryColor: string
  position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'
  theme: 'light' | 'dark'
}

export type Conversation = {
  id: string
  projectId: string
  visitorId: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export type Message = {
  role: 'user' | 'assistant'
  content: string
  createdAt: Date
}

export type Knowledge = {
  id: string
  projectId: string
  name: string
  type: 'text' | 'pdf' | 'md' | 'txt'
  url: string
  size: number
  createdAt: Date
}