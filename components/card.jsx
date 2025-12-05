export function Card({ title, children, className }) {
    return (
        <div className={['victorian-card', className].filter(Boolean).join(' ')}>
            <div className="flex flex-col gap-4 px-8 py-8 relative z-10">
                {title && (
                    <h3 className="victorian-title text-center w-full block">{title}</h3>
                )}
                <div className="victorian-divider"></div>
                {children}
            </div>
            {/* Ephemera-style corner filigree decorations */}
            <div className="absolute bottom-3 left-3 w-5 h-5 border-l-2 border-b-2 opacity-50" style={{ borderColor: 'var(--color-accent)' }}></div>
            <div className="absolute bottom-3 right-3 w-5 h-5 border-r-2 border-b-2 opacity-50" style={{ borderColor: 'var(--color-accent)' }}></div>
        </div>
    );
}
