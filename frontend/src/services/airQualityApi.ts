
import axios from 'axios'

const airQualityApi = axios.create({
  baseURL: 'http://localhost:8082',
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface AirQualityReading {
  id: number
  location: string
  pm25: number
  pm10: number
  co2: number
  temperature: number
  humidity: number
  timestamp?: string
}

export interface AirQualityCreate {
  location: string
  pm25: number
  pm10: number
  co2: number
  temperature: number
  humidity: number
}

export const getAirQualityReadings = async (): Promise<AirQualityReading[]> => {
  const response = await airQualityApi.get('/air-quality/readings')
  return response.data
}

export const createAirQualityReading = async (
  reading: AirQualityCreate
): Promise<AirQualityReading> => {
  const response = await airQualityApi.post('/air-quality/readings', reading)
  return response.data
}

export const deleteAirQualityReading = async (
  readingId: number
): Promise<void> => {
  await airQualityApi.delete(`/air-quality/readings/${readingId}`)
}
