"use client"

import { useEffect, useRef } from "react"


export function SubscribeSection() {
  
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
    <>
      <style>{`
        input[type="email"] {
          border: 1px solid var(--border) !important;
          padding-left: 10px !important;
          font-size: 14px;
        }
          input[type="text"] {
          border: 1px solid var(--border) !important;
          padding-left: 10px !important;
          font-size: 14px;
        }
        div[data-targetproperty="emailaddress1"] {
          display: flex !important;
        }
        th.inner {
          padding: 10px 0px !important;
        }
        tbody tr th:first-child {
          padding: 10px 0px !important;
        }
        fieldset input[type="checkbox"] {
          accent-color: var(--cv-navy);
          width: 14px;
          height: 14px;
          cursor: pointer;
        }
        fieldset {
          margin-top: 16px;
        }
        fieldset label {
          font-size: 12.5px;
          color: var(--cv-text-dark);
          cursor: pointer;
        }
        fieldset > div {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        .onFormSubmittedFeedback {
          height: auto !important;
        }
      `}</style>
      <section
        style={{ borderTop: '1px solid var(--border)', marginTop: '64px', paddingTop: '48px' }}
      >
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            overflow: 'hidden',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left */}
            <div
              style={{
                backgroundColor: 'var(--cv-navy)',
                padding: '36px',
              }}
            >
              <p
                className="font-sans"
                style={{ fontSize: '22px', color: '#ffffff', marginBottom: '10px', lineHeight: '1.3', fontWeight: 600 }}
              >
                Stay in the loop
              </p>
              <p className="font-sans" style={{ fontSize: '13.5px', color: '#ffffff', lineHeight: '1.65' }}>
                Receive quarterly fund commentary, market research, and event invitations from the Connetic team directly to your inbox.
              </p>
            </div>

            {/* Right */}
            <div style={{ backgroundColor: '#ffffff', padding: '36px' }}>
              <div
                data-form-id="7a054c25-8d49-f111-bec5-000d3a12c8ba"
                data-form-api-url="https://public-usa.mkt.dynamics.com/api/v1.0/orgs/f79bb57b-ae8d-44a4-b5b9-e86f44a2f198/landingpageforms"
                data-cached-form-url="https://assets-usa.mkt.dynamics.com/f79bb57b-ae8d-44a4-b5b9-e86f44a2f198/digitalassets/forms/7a054c25-8d49-f111-bec5-000d3a12c8ba"
                className="w-full"
                style={{
                  '--form-input-border-color': 'var(--border)',
                  '--form-input-border-radius': 'var(--radius)',
                  '--form-input-padding': '9px 12px',
                  '--form-input-font-size': '13px',
                  '--form-button-background-color': 'var(--cv-navy)',
                  '--form-button-text-color': '#ffffff',
                  '--form-button-border-radius': 'var(--radius)',
                  '--form-button-padding': '9px 18px',
                  '--form-button-font-size': '13px',
                  '--form-button-font-weight': '600',
                  '--form-checkbox-accent-color': 'var(--cv-navy)',
                  '--form-label-font-size': '12.5px',
                  '--form-label-color': 'var(--cv-text-dark)',
                } as React.CSSProperties}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}