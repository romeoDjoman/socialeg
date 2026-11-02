'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'yearly' | 'quarterly'>('yearly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'What is Mobbin?',
      a: 'Mobbin is the world’s largest UI & UX reference library for digital product designers, engineers, and researchers, documenting real design patterns from hundreds of top-tier apps.',
    },
    {
      q: 'How often do you update the library?',
      a: 'We add new screens, apps, and flows every week. Our curation team continuously monitors App Store releases and major product updates.',
    },
    {
      q: 'Can I cancel my subscription anytime?',
      a: 'Yes, you can cancel your subscription at any time directly from your account settings. You will retain access until the end of your billing cycle.',
    },
    {
      q: 'What is the difference between Enterprise and Team plans?',
      a: 'Enterprise plans include SAML SSO, SOC 2 type II compliance reports, custom billing invoicing, and dedicated design research concierge support.',
    },
  ];

  return (
    <div className="flex flex-col py-16 md:py-24">
      <div className="mx-auto max-w-[1728px] px-5 md:px-8">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-6xl md:text-7xl">
            Design like a Pro.
          </h1>
          <p className="mt-4 text-feature text-text-secondary sm:text-xl">
            Get full access to apps &amp; sites, unlimited collections, MCP, and more.
          </p>

          {/* Billing Switcher */}
          <div className="mt-10 inline-flex items-center gap-1 rounded-full bg-background-tertiary p-1">
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`rounded-full px-5 py-2 text-body-bold transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-background-primary text-text-primary shadow-sm'
                  : 'text-text-tertiary hover:text-text-primary'
              }`}
            >
              Yearly
            </button>
            <button
              onClick={() => setBillingCycle('quarterly')}
              className={`rounded-full px-5 py-2 text-body-bold transition-colors ${
                billingCycle === 'quarterly'
                  ? 'bg-background-primary text-text-primary shadow-sm'
                  : 'text-text-tertiary hover:text-text-primary'
              }`}
            >
              Quarterly
            </button>
          </div>

          <div className="mt-3 text-caption font-semibold text-blue-600">
            Save 33% on a yearly subscription
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          
          {/* Pro Plan (Popular) */}
          <div className="relative flex flex-col justify-between rounded-32 border-2 border-text-primary bg-background-primary p-8 shadow-xl">
            <div className="absolute -top-3.5 left-8 rounded-full bg-background-inverse px-3.5 py-1 text-caption-bold text-text-inverse">
              Popular
            </div>

            <div>
              <h2 className="text-title-2 font-bold text-text-primary">Pro</h2>
              <p className="mt-2 text-body text-text-secondary">
                For individuals and freelancers
              </p>

              <div className="mt-6 flex items-baseline">
                <span className="text-5xl font-extrabold tracking-tight text-text-primary">
                  {billingCycle === 'yearly' ? '$15' : '$20'}
                </span>
                <span className="ml-2 text-caption text-text-tertiary">
                  per month, billed {billingCycle}
                </span>
              </div>

              <hr className="my-6 border-border-primary" />

              <ul className="flex flex-col gap-3 text-body text-text-secondary">
                {[
                  'For 1 member only',
                  'All apps & sites library',
                  'Multi-step user flows',
                  'UI element & screen filters',
                  'Unlimited collections',
                  'Mobbin MCP Server access',
                  'High-res screen exports',
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/signup"
              className="mt-8 flex h-12 w-full items-center justify-center rounded-full bg-background-inverse text-body-bold text-text-inverse hover:bg-background-inverse-hover"
            >
              Get Pro
            </Link>
          </div>

          {/* Team Plan */}
          <div className="flex flex-col justify-between rounded-32 border border-border-secondary bg-background-primary p-8 hover:border-border-secondary-hover">
            <div>
              <h2 className="text-title-2 font-bold text-text-primary">Team</h2>
              <p className="mt-2 text-body text-text-secondary">
                For design teams and agencies
              </p>

              <div className="mt-6 flex items-baseline">
                <span className="text-5xl font-extrabold tracking-tight text-text-primary">
                  {billingCycle === 'yearly' ? '$25' : '$30'}
                </span>
                <span className="ml-2 text-caption text-text-tertiary">
                  per member/mo, billed {billingCycle}
                </span>
              </div>

              <hr className="my-6 border-border-primary" />

              <ul className="flex flex-col gap-3 text-body text-text-secondary">
                {[
                  'Everything in Pro, plus:',
                  'Shared team collections',
                  'Centralized billing & seat management',
                  '2x AI Search credits',
                  'Slack integration',
                  'Team comment & collaboration',
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/signup"
              className="mt-8 flex h-12 w-full items-center justify-center rounded-full bg-background-tertiary text-body-bold text-text-primary hover:bg-background-tertiary-hover"
            >
              Create team
            </Link>
          </div>

          {/* Enterprise Plan */}
          <div className="flex flex-col justify-between rounded-32 border border-border-secondary bg-background-primary p-8 hover:border-border-secondary-hover">
            <div>
              <h2 className="text-title-2 font-bold text-text-primary">Enterprise</h2>
              <p className="mt-2 text-body text-text-secondary">
                For organizations with advanced security
              </p>

              <div className="mt-6 flex items-baseline">
                <span className="text-4xl font-extrabold tracking-tight text-text-primary">
                  Custom
                </span>
              </div>

              <hr className="my-6 border-border-primary" />

              <ul className="flex flex-col gap-3 text-body text-text-secondary">
                {[
                  'Everything in Team, plus:',
                  'SAML SSO & SCIM provisioning',
                  'SOC 2 Type II reports & MSA',
                  'Custom invoicing & PO terms',
                  'Dedicated account manager',
                  'Custom design curation on-demand',
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="mailto:sales@mobbin.com"
              className="mt-8 flex h-12 w-full items-center justify-center rounded-full border border-border-secondary bg-background-primary text-body-bold text-text-primary hover:border-border-secondary-hover hover:bg-background-secondary"
            >
              Contact Sales
            </a>
          </div>

        </div>

        {/* FAQ Section */}
        <div className="mt-28 mx-auto max-w-3xl">
          <h2 className="text-center text-title-1 font-semibold text-text-primary mb-8">
            Frequently asked questions
          </h2>
          <div className="flex flex-col divide-y divide-border-primary rounded-24 border border-border-primary bg-background-primary">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="p-6">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left text-title-3 font-semibold text-text-primary"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-body text-text-secondary">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

