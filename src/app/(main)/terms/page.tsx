
"use client";

import { useEffect, useState } from "react";

export default function TermsPage() {
    const [date, setDate] = useState('');

  useEffect(() => {
    setDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }))
  }, [])

  return (
    <div className="container mx-auto py-16 sm:py-24">
        <article className="prose prose-lg max-w-4xl mx-auto">
        <h1>Terms of Service</h1>
        <p className="text-sm text-muted-foreground">Last updated: {date}</p>

        <h2>1. Introduction</h2>
        <p>
            Welcome to SmartSupply Agri. These Terms of Service ("Terms", "Terms of Service") govern your use of our website located at [website URL] (together or individually "Service") operated by SmartSupply Agri.
        </p>
        <p>
            Our Privacy Policy also governs your use of our Service and explains how we collect, safeguard and disclose information that results from your use of our web pages.
        </p>

        <h2>2. Communications</h2>
        <p>
            By using our Service, you agree to subscribe to newsletters, marketing or promotional materials and other information we may send. However, you may opt out of receiving any, or all, of these communications from us by following the unsubscribe link or by emailing at [email].
        </p>

        <h2>3. Purchases</h2>
        <p>
            If you wish to purchase any product or service made available through Service ("Purchase"), you may be asked to supply certain information relevant to your Purchase including, without limitation, your credit card number, the expiration date of your credit card, your billing address, and your shipping information.
        </p>

        <h2>4. Prohibited Uses</h2>
        <p>
            You may use Service only for lawful purposes and in accordance with Terms. You agree not to use Service in any way that violates any applicable national or international law or regulation.
        </p>

        <h2>5. Contact Us</h2>
        <p>
            Please send your feedback, comments, requests for technical support by email: support@smartsupply.agri.
        </p>
        </article>
    </div>
  )
}
