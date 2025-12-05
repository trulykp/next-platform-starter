import Link from 'next/link';

export function Footer() {
    return (
        <footer className="pt-16 pb-12 sm:pt-24 sm:pb-16 text-center">
            <div className="victorian-divider mb-6"></div>
            <p className="text-sm italic font-serif" style={{ color: 'var(--color-secondary)' }}>
                Crafted with utmost care upon the distinguished platform of{' '}
                <Link href="https://netlify.com" className="font-semibold" style={{ color: 'var(--color-primary)', textDecorationColor: 'var(--color-accent)' }}>
                    Netlify
                </Link>
            </p>
        </footer>
    );
}