import { useEffect, useState } from 'react'

export function Greeting({ name, _later }: { name: string; _later?: string }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setShown(true), 100)
    return () => window.clearTimeout(timer)
  }, [])
  return <p hidden={!shown}>Hello {name}</p>
}
