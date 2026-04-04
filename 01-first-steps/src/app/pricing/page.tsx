import { Metadata } from "next";

export const metadata:Metadata = {
 title: 'Page Title',
 description: 'Page Desc',
 keywords: ['keyword1', 'keyword2']
};

export default function PricingPage() {
    return (
        <>
        <span className="text-7xl">Pricing  Page</span>
        </>
    )
} 