import { Metadata } from "next";

export const metadata: Metadata = {
 title: 'SEO Title',
 description: 'SEO  Desc',
 keywords: ['keyword1', 'keyword2']
};

export default function AboutPage() {
    return (
        <>
        <span className="text-7xl">About Page</span>
        </>
    )
} 