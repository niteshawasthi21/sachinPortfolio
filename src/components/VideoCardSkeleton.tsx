export default function VideoCardSkeleton() {
    return (
        <div className="animate-pulse">
            {/* Thumbnail skeleton */}
            <div className="h-64 w-full rounded-2xl bg-white/10" />

            {/* Title skeleton */}
            <div className="mt-4 h-4 w-2/3 bg-white/10 rounded" />
        </div>
    );
}