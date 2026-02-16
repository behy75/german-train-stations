import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { fetchStations } from './stations.queries'

describe('fetchStations', () => {
  const mockStations = [
    {
      id: 1,
      name: 'Berlin Hbf',
      city: 'Berlin',
      lat: 52.5251,
      lng: 13.3694,
    },
  ]

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches and returns stations data', async () => {
    const mockFetch = vi.mocked(fetch)
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockStations),
    } as Response)

    const result = await fetchStations()

    expect(result).toEqual(mockStations)
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('throws an error when the response is not ok', async () => {
    const mockFetch = vi.mocked(fetch)
    mockFetch.mockResolvedValueOnce({
      ok: false,
      statusText: 'Not Found',
    } as Response)

    await expect(fetchStations()).rejects.toThrow(
      'Failed to fetch stations: Not Found',
    )
  })

  it('throws an error when the response is not an array', async () => {
    const mockFetch = vi.mocked(fetch)
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ invalid: 'data' }),
    } as Response)

    await expect(fetchStations()).rejects.toThrow(
      'Invalid data format: expected array of stations',
    )
  })
})
