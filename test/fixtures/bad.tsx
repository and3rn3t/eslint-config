import { useEffect, useState } from 'react'

export const notAComponent = (unused?: string) => 1

export function Broken({ id, data }: { id: string; data: any }) {
  const [value, setValue] = useState(0)
  debugger
  useEffect(() => {
    setValue(1)
  }, [])
  useEffect(() => {
    console.log(id)
  }, [])
  if (data) {
    useState(1)
  }
  return <p>{value}</p>
}
