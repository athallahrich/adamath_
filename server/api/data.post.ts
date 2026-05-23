import { writeFileSync } from 'fs'
import { resolve } from 'path'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const filePath = resolve(process.cwd(), 'data.json')
    
    // Write the updated data back to the file
    writeFileSync(filePath, JSON.stringify(body, null, 2), 'utf-8')
    
    return { success: true, message: 'Data saved successfully' }
  } catch (error) {
    console.error('Error writing data.json:', error)
    return { success: false, error: 'Failed to save data' }
  }
})
