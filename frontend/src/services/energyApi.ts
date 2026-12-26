
import axios from 'axios'

const energyApi = axios.create({
  baseURL: 'http://localhost:8082',
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface EnergyReading {
  id: number
  building: string
  room: string
  consumption: number
  timestamp?: string
}

export interface EnergyReadingCreate {
  building: string
  room: string
  consumption: number
}

export const getEnergyReadings = async (): Promise<EnergyReading[]> => {
  const response = await energyApi.get<EnergyReading[]>(
    '/energy/readings'
  )
  return response.data
}

export const createEnergyReading = async (
  reading: EnergyReadingCreate
): Promise<EnergyReading> => {
  const response = await energyApi.post<EnergyReading>(
    '/energy/readings',
    reading
  )
  return response.data
}

export const getEnergyReading = async (
  readingId: number
): Promise<EnergyReading> => {
  const response = await energyApi.get<EnergyReading>(
    `/energy/readings/${readingId}`
  )
  return response.data
}

export const deleteEnergyReading = async (
  readingId: number
): Promise<void> => {
  await energyApi.delete(`/energy/readings/${readingId}`)
}
