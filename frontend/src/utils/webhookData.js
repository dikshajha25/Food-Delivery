export const createSampleWebhookEvents = () => {
  const sampleEvents = [
    {
      eventId: "evt_1234567890",
      eventType: "checkout.session.completed",
      orderId: 1001,
      amount: 37.96,
      currency: "USD",
      paymentStatus: "Success",
      customerEmail: "john.doe@example.com",
      paymentMethod: "card",
      stripeSessionId: "cs_test_1234567890",
      createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString()
    },
    {
      eventId: "evt_1234567891",
      eventType: "payment_intent.succeeded",
      orderId: 1002,
      amount: 23.98,
      currency: "USD",
      paymentStatus: "Success",
      customerEmail: "jane.smith@example.com",
      paymentMethod: "card",
      stripeSessionId: "pi_test_1234567891",
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
    },
    {
      eventId: "evt_1234567892",
      eventType: "payment_intent.failed",
      orderId: 1005,
      amount: 45.50,
      currency: "USD",
      paymentStatus: "Failed",
      customerEmail: "bob.wilson@example.com",
      paymentMethod: "card",
      stripeSessionId: "pi_test_1234567892",
      createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString()
    },
    {
      eventId: "evt_1234567893",
      eventType: "checkout.session.completed",
      orderId: 1003,
      amount: 26.96,
      currency: "USD",
      paymentStatus: "Success",
      customerEmail: "mike.johnson@example.com",
      paymentMethod: "card",
      stripeSessionId: "cs_test_1234567893",
      createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString()
    },
    {
      eventId: "evt_1234567894",
      eventType: "payment_intent.processing",
      orderId: 1006,
      amount: 18.75,
      currency: "USD",
      paymentStatus: "Pending",
      customerEmail: "alice.brown@example.com",
      paymentMethod: "card",
      stripeSessionId: "pi_test_1234567894",
      createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString()
    },
    {
      eventId: "evt_1234567895",
      eventType: "payment_intent.failed",
      orderId: 1007,
      amount: 32.40,
      currency: "USD",
      paymentStatus: "Failed",
      customerEmail: "charlie.davis@example.com",
      paymentMethod: "card",
      stripeSessionId: "pi_test_1234567895",
      createdAt: new Date(Date.now() - 90 * 60 * 1000).toISOString()
    }
  ]

  const existingEvents = JSON.parse(localStorage.getItem('webhookEvents') || '[]')
  if (existingEvents.length === 0) {
    localStorage.setItem('webhookEvents', JSON.stringify(sampleEvents))
  }
}