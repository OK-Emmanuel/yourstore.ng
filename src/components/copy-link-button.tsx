"use client";

import { useState } from "react";

export default function CopyLinkButton({ link }: { link: string }) {
    const [copied, setCopied] = useState(false);

    function handleCopy() {
        navigator.clipboard.writeText(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    return (
        <div className="flex gap-2">
            <input
                type="text"
                value={link}
                readOnly
                className="flex-1 px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm"
            />
            <button
                onClick={handleCopy}
                className="px-6 py-2.5 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors cursor-pointer text-sm"
            >
                {copied ? "✓ Copied!" : "Copy"}
            </button>
        </div>
    );
}
