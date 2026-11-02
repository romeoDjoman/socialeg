'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, Terminal, Copy, Check, Sparkles, Code2 } from 'lucide-react';

export default function McpPage() {
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const mcpConfig = `{
  "mcpServers": {
    "mobbin": {
      "command": "npx",
      "args": ["-y", "@mobbin/mcp-server"],
      "env": {
        "MOBBIN_API_KEY": "YOUR_API_KEY"
      }
    }
  }
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(mcpConfig);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <div className="flex flex-col py-16 md:py-24">
      <div className="mx-auto max-w-[1728px] px-5 md:px-8">
        
        {/* Hero */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-caption-bold text-blue-700">
            <Sparkles className="h-4 w-4" />
            <span>Mobbin MCP Server</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-6xl md:text-7xl lg:text-[76px] lg:leading-[1.05]">
            The design reference your AI agents are missing.
          </h1>

          <p className="mt-6 text-feature text-text-secondary sm:text-xl">
            AI agents can write code, but they don&rsquo;t know what works in production. They guess&hellip; and it shows. Mobbin MCP connects 620,000+ real screens directly to Cursor, Claude, Antigravity, and your AI pipelines.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/signup"
              className="flex h-12 items-center justify-center rounded-full bg-background-inverse px-6 text-body-bold text-text-inverse hover:bg-background-inverse-hover"
            >
              Get your API Key
            </Link>
            <a
              href="#setup"
              className="flex h-12 items-center justify-center rounded-full border border-border-secondary bg-background-primary px-6 text-body-bold text-text-primary hover:border-border-secondary-hover hover:bg-background-secondary"
            >
              Read Docs
            </a>
          </div>
        </div>

        {/* Code Setup Section */}
        <div id="setup" className="mx-auto mt-20 max-w-3xl">
          <div className="overflow-hidden rounded-24 border border-border-primary bg-background-inverse text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-800 px-6 py-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-gray-400" />
                <span className="font-mono text-caption text-gray-300">mcp-config.json</span>
              </div>
              <button
                onClick={copyCode}
                className="flex items-center gap-1.5 rounded-full bg-gray-800 px-3 py-1 text-caption text-gray-300 hover:bg-gray-700 hover:text-white"
              >
                {copiedSnippet ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedSnippet ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-gray-300">
              <code>{mcpConfig}</code>
            </pre>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mx-auto mt-24 max-w-4xl">
          <h2 className="text-center text-title-1 font-bold text-text-primary mb-12">
            Ask anything. Get real screens back.
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                prompt: '"How does Linear design their keyboard shortcut navigation dialog?"',
                desc: 'Your agent retrieves exact components, state transitions, and responsive layout guidelines.',
              },
              {
                prompt: '"Show me how Revolut structures their multi-currency wallet balance screen."',
                desc: 'Inspect color contrasts, card spacing, and typography scales from live production apps.',
              },
              {
                prompt: '"Extract the step-by-step account onboarding flow of Duolingo."',
                desc: 'Reconstruct UX flows with zero hallucination based on actual shipped app sequences.',
              },
              {
                prompt: '"Find all travel booking search filters with date pickers on iOS."',
                desc: 'Discover verified interaction patterns instead of guessing UI structure.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-24 border border-border-secondary bg-background-primary p-6 shadow-sm"
              >
                <div className="font-mono text-body font-semibold text-blue-600">
                  {item.prompt}
                </div>
                <p className="mt-3 text-body text-text-secondary">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

