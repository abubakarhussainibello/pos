"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Send, CheckCircle, XCircle, Clock, Wifi } from "lucide-react"

interface TransactionPayload {
  marchant_number: string
  provider_id: number
  payment_reference: string
  amount: number
  status: string
  terminal_number: string
  transaction_type: string
  location: string
  transaction_time: string
  issuing_bank: string
  ptsp_charge: number
}

export function POSTerminal() {
  const [payload, setPayload] = useState<TransactionPayload>({
    marchant_number: "MCH-20250918-001",
    provider_id: 2,
    payment_reference: "REF123456789",
    amount: 8400000.5,
    status: "success",
    terminal_number: "T123456",
    transaction_type: "Withdrawal",
    location: "Lagos, Nigeria",
    transaction_time: new Date().toISOString().slice(0, 19).replace("T", " "),
    issuing_bank: "GTBank",
    ptsp_charge: 50.25,
  })

  const [apiEndpoint, setApiEndpoint] = useState("https://api.example.com/transactions")
  const [isLoading, setIsLoading] = useState(false)
  const [response, setResponse] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (field: keyof TransactionPayload, value: string | number) => {
    setPayload((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const sendTransaction = async () => {
    setIsLoading(true)
    setError(null)
    setResponse(null)

    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()
      setResponse({ status: response.status, data })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send transaction")
    } finally {
      setIsLoading(false)
    }
  }

  const generateNewReference = () => {
    const ref = `REF${Date.now()}`
    handleInputChange("payment_reference", ref)
  }

  const updateTimestamp = () => {
    const now = new Date().toISOString().slice(0, 19).replace("T", " ")
    handleInputChange("transaction_time", now)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Terminal Header */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <CreditCard className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold">POS Terminal Simulator</CardTitle>
                <p className="text-sm text-muted-foreground">Transaction Processing System</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-success border-success/20 bg-success/10">
                <Wifi className="h-3 w-3 mr-1" />
                Online
              </Badge>
              <Badge variant="outline" className="font-mono">
                {payload.terminal_number}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Transaction Form */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Transaction Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="merchant">Merchant Number</Label>
                <Input
                  id="merchant"
                  value={payload.marchant_number}
                  onChange={(e) => handleInputChange("marchant_number", e.target.value)}
                  className="font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="terminal">Terminal Number</Label>
                <Input
                  id="terminal"
                  value={payload.terminal_number}
                  onChange={(e) => handleInputChange("terminal_number", e.target.value)}
                  className="font-mono"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reference">Payment Reference</Label>
              <div className="flex gap-2">
                <Input
                  id="reference"
                  value={payload.payment_reference}
                  onChange={(e) => handleInputChange("payment_reference", e.target.value)}
                  className="font-mono"
                />
                <Button variant="outline" size="sm" onClick={generateNewReference}>
                  Generate
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (₦)</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={payload.amount}
                  onChange={(e) => handleInputChange("amount", Number.parseFloat(e.target.value))}
                  className="font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="charge">PTSP Charge (₦)</Label>
                <Input
                  id="charge"
                  type="number"
                  step="0.01"
                  value={payload.ptsp_charge}
                  onChange={(e) => handleInputChange("ptsp_charge", Number.parseFloat(e.target.value))}
                  className="font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Transaction Type</Label>
                <Select
                  value={payload.transaction_type}
                  onValueChange={(value) => handleInputChange("transaction_type", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Withdrawal">Withdrawal</SelectItem>
                    <SelectItem value="Deposit">Deposit</SelectItem>
                    <SelectItem value="Transfer">Transfer</SelectItem>
                    <SelectItem value="Balance Inquiry">Balance Inquiry</SelectItem>
                    <SelectItem value="Purchase">Purchase</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={payload.status} onValueChange={(value) => handleInputChange("status", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bank">Issuing Bank</Label>
              <Select value={payload.issuing_bank} onValueChange={(value) => handleInputChange("issuing_bank", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GTBank">GTBank</SelectItem>
                  <SelectItem value="Access Bank">Access Bank</SelectItem>
                  <SelectItem value="First Bank">First Bank</SelectItem>
                  <SelectItem value="Zenith Bank">Zenith Bank</SelectItem>
                  <SelectItem value="UBA">UBA</SelectItem>
                  <SelectItem value="Fidelity Bank">Fidelity Bank</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={payload.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timestamp">Transaction Time</Label>
              <div className="flex gap-2">
                <Input
                  id="timestamp"
                  value={payload.transaction_time}
                  onChange={(e) => handleInputChange("transaction_time", e.target.value)}
                  className="font-mono"
                />
                <Button variant="outline" size="sm" onClick={updateTimestamp}>
                  Now
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="provider">Provider ID</Label>
              <Input
                id="provider"
                type="number"
                value={payload.provider_id}
                onChange={(e) => handleInputChange("provider_id", Number.parseInt(e.target.value))}
                className="font-mono"
              />
            </div>
          </CardContent>
        </Card>

        {/* API Configuration & Response */}
        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>API Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="endpoint">API Endpoint</Label>
                <Input
                  id="endpoint"
                  value={apiEndpoint}
                  onChange={(e) => setApiEndpoint(e.target.value)}
                  placeholder="https://api.example.com/transactions"
                  className="font-mono"
                />
              </div>

              <Button
                onClick={sendTransaction}
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Processing Transaction...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send Transaction
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Response Display */}
          {(response || error) && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {error ? (
                    <>
                      <XCircle className="h-5 w-5 text-destructive" />
                      Error Response
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5 text-success" />
                      API Response
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {error ? (
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <p className="text-destructive font-mono text-sm">{error}</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant={response?.status === 200 ? "default" : "destructive"}>
                        Status: {response?.status}
                      </Badge>
                    </div>
                    <Separator />
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <pre className="text-xs font-mono overflow-x-auto whitespace-pre-wrap">
                        {JSON.stringify(response?.data, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Payload Preview */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Payload Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-muted/50 rounded-lg">
                <pre className="text-xs font-mono overflow-x-auto whitespace-pre-wrap">
                  {JSON.stringify(payload, null, 2)}
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
