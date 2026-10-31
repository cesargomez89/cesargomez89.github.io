import { posts } from '../../data/posts';
import { notFound } from 'next/navigation';
import Link from 'next/link';

import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';


export async function generateStaticParams() {
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = posts.find((p) => p.slug === slug);

    if (!post) return {};

    return {
        title: post.title,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: 'article',
            publishedTime: post.date,
            url: `https://cesargomez89.github.io/blog/${post.slug}`,
            images: [
                {
                    url: post.image || '/profile.jpeg',
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt,
            images: [post.image || '/profile.jpeg'],
        },
    };
}

export default async function BlogPost({ params }) {
    const { slug } = await params;
    const post = posts.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#1a1614] text-[#FAF9F6] selection:bg-[#e32c22] selection:text-white">
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-red-900/5 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-red-900/5 blur-[120px]" />
            </div>

            <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
                <Link
                    href="/#blog"
                    className="inline-flex items-center gap-2 text-[#d6d3d1]/60 hover:text-white transition-colors mb-12 group"
                >
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                    Back to insights
                </Link>

                <article className="space-y-12">
                    <header className="space-y-8">
                        {post.image && (
                            <div className="relative aspect-[21/9] w-full overflow-hidden rounded-3xl border border-[#3d3835]">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1614]/60 to-transparent" />
                            </div>
                        )}
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-[#e7ad52] font-medium">
                                <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span>
                                <span className="w-1 h-1 rounded-full bg-[#3d3835]" />
                                <span>{post.category || 'Architecture'}</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                                {post.title}
                            </h1>
                        </div>
                    </header>

                    <div className="prose prose-invert prose-red max-w-none prose-headings:text-white prose-p:text-[#d6d3d1]/80 prose-p:leading-relaxed prose-a:text-[#e32c22] prose-code:text-[#e7ad52] prose-code:before:content-none prose-code:after:content-none prose-img:rounded-2xl prose-pre:bg-transparent prose-pre:p-0">
                        <ReactMarkdown
                            components={{
                                code({ node, inline, className, children, ...props }) {
                                    const match = /language-(\w+)/.exec(className || '');

                                    if (!inline && match && match[1] === 'mermaid') {
                                        return <Mermaid chart={String(children).replace(/\n$/, '')} />;
                                    }

                                    return !inline && match ? (

                                        <div className="rounded-2xl overflow-hidden border border-[#3d3835] my-8">
                                            <div className="bg-[#2a2624] px-4 py-2 border-b border-[#3d3835] flex justify-between items-center">
                                                <span className="text-xs font-mono text-[#5c5450] uppercase tracking-widest">{match[1]}</span>
                                                <div className="flex gap-1.5">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-[#1a1614]" />
                                                    <div className="w-2.5 h-2.5 rounded-full bg-[#1a1614]" />
                                                    <div className="w-2.5 h-2.5 rounded-full bg-[#1a1614]" />
                                                </div>
                                            </div>
                                            <SyntaxHighlighter
                                                style={vscDarkPlus}
                                                language={match[1]}
                                                PreTag="div"
                                                customStyle={{
                                                    margin: 0,
                                                    padding: '1.5rem',
                                                    fontSize: '0.9rem',
                                                    lineHeight: '1.6',
                                                    background: 'transparent',
                                                }}
                                                {...props}
                                            >
                                                {String(children).replace(/\n$/, '')}
                                            </SyntaxHighlighter>
                                        </div>
                                    ) : (
                                        <code className={`${className} bg-[#e32c22]/10 px-1.5 py-0.5 rounded text-[#e7ad52] font-mono text-sm`} {...props}>
                                            {children}
                                        </code>
                                    );
                                },
                            }}
                        >
                            {post.content}
                        </ReactMarkdown>
                    </div>
                </article>
            </div>
        </main>
    );
}
