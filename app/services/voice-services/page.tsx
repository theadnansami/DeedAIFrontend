"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Volume2, Languages } from "lucide-react"
import Link from "next/link"

export default function VoiceServicesPage() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [text, setText] = useState("হ্যালো, এটি বাংলা ভাষার একটি উদাহরণ। এই ডিড নথি যাচাই করার জন্য ডেমো ট্রান্সক্রিপশন।")
  const [selectedVoice, setSelectedVoice] = useState<string>("")
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices()
      setVoices(availableVoices)

      // Auto-select first Bengali voice if available
      const banglaVoice = availableVoices.find((v) => v.lang?.toLowerCase().startsWith("bn"))
      if (banglaVoice && !selectedVoice) {
        setSelectedVoice(banglaVoice.name)
      }
    }

    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices

    return () => {
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [selectedVoice])

  const banglaVoices = voices.filter((v) => v.lang?.toLowerCase().startsWith("bn"))
  const fallbackVoices = voices
    .filter((v) => v.lang?.toLowerCase().startsWith("en") || v.lang?.toLowerCase().startsWith("hi") || v.default)
    .slice(0, 3)

  const availableVoices = banglaVoices.length > 0 ? banglaVoices : fallbackVoices

  const handleSpeak = () => {
    if (!text.trim()) {
      setError("Please enter text to speak")
      return
    }

    // Stop any ongoing speech
    window.speechSynthesis.cancel()

    try {
      const utterance = new SpeechSynthesisUtterance(text)

      // Set voice if selected
      const voice = voices.find((v) => v.name === selectedVoice)
      if (voice) {
        utterance.voice = voice
        utterance.lang = voice.lang
      } else {
        utterance.lang = "bn-BD" // Default to Bengali Bangladesh
      }

      // Set speech parameters
      utterance.rate = 0.9
      utterance.pitch = 1.0
      utterance.volume = 1.0

      // Event handlers
      utterance.onstart = () => {
        setIsSpeaking(true)
        setError("")
      }

      utterance.onend = () => {
        setIsSpeaking(false)
      }

      utterance.onerror = (event) => {
        setIsSpeaking(false)
        setError(`Speech synthesis error: ${event.error}`)
      }

      window.speechSynthesis.speak(utterance)
    } catch (err) {
      setError("Speech synthesis not supported in this browser")
      setIsSpeaking(false)
    }
  }

  const handleStop = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-yellow-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bengali Voice Services</h1>
            <p className="text-gray-600 mt-1">Text-to-Speech using Web Speech API</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5" />
                  Text-to-Speech
                </CardTitle>
                <CardDescription>Enter Bengali text and select voice for speech synthesis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Text Input */}
                <div>
                  <Label htmlFor="speech-text">Text to Speak</Label>
                  <Textarea
                    id="speech-text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter Bengali text here..."
                    className="min-h-32 mt-2"
                  />
                </div>

                {/* Voice Selection */}
                <div>
                  <Label htmlFor="voice-select">Voice Selection</Label>
                  <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select a voice" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableVoices.map((voice) => (
                        <SelectItem key={voice.name} value={voice.name}>
                          {voice.name} ({voice.lang})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {banglaVoices.length === 0 && (
                    <p className="text-xs text-amber-600 mt-1">No Bengali voices found. Using fallback voices.</p>
                  )}
                </div>

                {/* Control Buttons */}
                <div className="flex gap-2">
                  <Button onClick={handleSpeak} disabled={isSpeaking || !text.trim()} className="flex-1">
                    <Volume2 className="w-4 h-4 mr-2" />
                    {isSpeaking ? "Speaking..." : "Speak"}
                  </Button>

                  {isSpeaking && (
                    <Button onClick={handleStop} variant="outline">
                      Stop
                    </Button>
                  )}
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Technical Specs */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Technical Specifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <span className="font-medium">Technology:</span>
                  <p className="text-gray-600">Web Speech API (SpeechSynthesis)</p>
                </div>
                <div>
                  <span className="font-medium">Supported Languages:</span>
                  <p className="text-gray-600">Bengali (bn-BD, bn-IN), English fallback</p>
                </div>
                <div>
                  <span className="font-medium">Voice Count:</span>
                  <p className="text-gray-600">
                    {banglaVoices.length} Bengali, {voices.length} total
                  </p>
                </div>
                <div>
                  <span className="font-medium">Browser Support:</span>
                  <p className="text-gray-600">Chrome, Firefox, Safari, Edge</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="w-5 h-5" />
                  Voice Information
                </CardTitle>
                <CardDescription>Details about the selected voice and speech synthesis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedVoice && (
                  <>
                    {/* Selected Voice Info */}
                    <div>
                      <h3 className="font-semibold text-lg mb-3">Selected Voice</h3>
                      <div className="bg-gray-50 p-4 rounded-lg border">
                        {(() => {
                          const voice = voices.find((v) => v.name === selectedVoice)
                          return voice ? (
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">{voice.name}</Badge>
                                <Badge variant={voice.lang?.startsWith("bn") ? "default" : "secondary"}>
                                  {voice.lang}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">
                                {voice.localService ? "Local voice" : "Network voice"} •
                                {voice.default ? " Default" : " Alternative"}
                              </p>
                            </div>
                          ) : (
                            <p className="text-gray-500">No voice selected</p>
                          )
                        })()}
                      </div>
                    </div>

                    <Separator />
                  </>
                )}

                {/* Available Voices */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Available Bengali Voices</h3>
                  {banglaVoices.length > 0 ? (
                    <div className="grid gap-2">
                      {banglaVoices.map((voice) => (
                        <div key={voice.name} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{voice.name}</p>
                            <p className="text-sm text-gray-600">{voice.lang}</p>
                          </div>
                          <div className="flex gap-1">
                            {voice.default && (
                              <Badge variant="outline" className="text-xs">
                                Default
                              </Badge>
                            )}
                            {voice.localService && (
                              <Badge variant="outline" className="text-xs">
                                Local
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-amber-50 border border-amber-200 rounded-lg">
                      <Languages className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                      <p className="font-medium text-amber-800">No Bengali voices installed</p>
                      <p className="text-sm text-amber-600 mt-1">
                        Install Bengali language support in your operating system for better voice quality.
                      </p>
                    </div>
                  )}
                </div>

                {/* Speech Status */}
                {isSpeaking && (
                  <div className="text-center py-6 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="animate-pulse">
                      <Volume2 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    </div>
                    <p className="font-medium text-blue-800">Speaking...</p>
                    <p className="text-sm text-blue-600">Audio is being synthesized and played</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
