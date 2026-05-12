'use client'

import { useEffect } from 'react'

export default function DynamicsForm() {
  useEffect(() => {
    // Load the Dynamics form script
    const script = document.createElement('script')
    script.src = 'https://formui-usa1.mkt.dynamics.com/usa/FormLoader/FormLoader.bundle.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup script if needed
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])

  return (
    <div
      data-form-id="7a054c25-8d49-f111-bec5-000d3a12c8ba"
      data-form-api-url="https://public-usa.mkt.dynamics.com/api/v1.0/orgs/f79bb57b-ae8d-44a4-b5b9-e86f44a2f198/landingpageforms"
      data-cached-form-url="https://assets-usa.mkt.dynamics.com/f79bb57b-ae8d-44a4-b5b9-e86f44a2f198/digitalassets/forms/7a054c25-8d49-f111-bec5-000d3a12c8ba"
      className="w-full max-w-md"
    />
  )
}
