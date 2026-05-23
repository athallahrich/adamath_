import { readFileSync } from 'fs'
import { resolve } from 'path'

export default defineEventHandler((event) => {
  try {
    const filePath = resolve(process.cwd(), 'data.json')
    const fileContent = readFileSync(filePath, 'utf-8')
    return JSON.parse(fileContent)
  } catch (error) {
    console.error('Error reading data.json:', error)
    return { error: 'Failed to read data' }
  }
})
