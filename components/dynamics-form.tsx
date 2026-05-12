'use client'

import { useEffect } from 'react'

export default function WendalInquiryDynamicsForm() {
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
        data-form-id='2a082453-354e-f111-bec6-000d3a19ad7f'
        data-form-api-url='https://public-usa.mkt.dynamics.com/api/v1.0/orgs/f79bb57b-ae8d-44a4-b5b9-e86f44a2f198/landingpageforms'
        data-cached-form-url='https://assets-usa.mkt.dynamics.com/f79bb57b-ae8d-44a4-b5b9-e86f44a2f198/digitalassets/forms/2a082453-354e-f111-bec6-000d3a19ad7f' />
  )
}
