"use client"

import type React from "react"
import { createContext, useContext, useReducer, type ReactNode } from "react"

interface AnalyticsState {
  documentsProcessed: number
  fraudCasesDetected: number
  disputesPrevented: number
  activeUsers: number
  systemUptime: number
  verificationSuccessRate: number
  totalProcessingTime: number
  averageProcessingTime: number
  lastUpdated: Date
}

interface AnalyticsAction {
  type: "DOCUMENT_PROCESSED" | "FRAUD_DETECTED" | "DEED_PARSED" | "DISPUTE_PREVENTED" | "USER_ACTIVE"
  payload?: {
    processingTime?: number
    fraudDetected?: boolean
    disputePrevented?: boolean
  }
}

const initialState: AnalyticsState = {
  documentsProcessed: 12847,
  fraudCasesDetected: 23,
  disputesPrevented: 156,
  activeUsers: 3421,
  systemUptime: 99.8,
  verificationSuccessRate: 98.7,
  totalProcessingTime: 0,
  averageProcessingTime: 2.3,
  lastUpdated: new Date(),
}

function analyticsReducer(state: AnalyticsState, action: AnalyticsAction): AnalyticsState {
  switch (action.type) {
    case "DOCUMENT_PROCESSED":
      const newDocumentsProcessed = state.documentsProcessed + 1
      const newTotalTime = state.totalProcessingTime + (action.payload?.processingTime || 2.3)
      const newAverageTime = newTotalTime / newDocumentsProcessed

      return {
        ...state,
        documentsProcessed: newDocumentsProcessed,
        totalProcessingTime: newTotalTime,
        averageProcessingTime: Math.round(newAverageTime * 10) / 10,
        verificationSuccessRate: Math.min(99.9, state.verificationSuccessRate + 0.01),
        lastUpdated: new Date(),
      }

    case "FRAUD_DETECTED":
      return {
        ...state,
        fraudCasesDetected: state.fraudCasesDetected + 1,
        disputesPrevented: state.disputesPrevented + 1,
        lastUpdated: new Date(),
      }

    case "DEED_PARSED":
      return {
        ...state,
        documentsProcessed: state.documentsProcessed + 1,
        verificationSuccessRate: Math.min(99.9, state.verificationSuccessRate + 0.02),
        lastUpdated: new Date(),
      }

    case "DISPUTE_PREVENTED":
      return {
        ...state,
        disputesPrevented: state.disputesPrevented + 1,
        lastUpdated: new Date(),
      }

    case "USER_ACTIVE":
      return {
        ...state,
        activeUsers: state.activeUsers + 1,
        lastUpdated: new Date(),
      }

    default:
      return state
  }
}

const AnalyticsContext = createContext<{
  state: AnalyticsState
  dispatch: React.Dispatch<AnalyticsAction>
} | null>(null)

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(analyticsReducer, initialState)

  return <AnalyticsContext.Provider value={{ state, dispatch }}>{children}</AnalyticsContext.Provider>
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext)
  if (!context) {
    throw new Error("useAnalytics must be used within an AnalyticsProvider")
  }
  return context
}
