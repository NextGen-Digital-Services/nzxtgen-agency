import { Skeleton } from "@/components/ui/skeleton";

export function CardSkeleton() {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <Skeleton className="h-12 w-12 rounded-xl" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="space-y-2 pt-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
                <Skeleton className="h-3 w-3/5" />
            </div>
        </div>
    );
}

export function HeroSkeleton() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 space-y-8">
            <Skeleton className="h-8 w-32 rounded-full" />
            <Skeleton className="h-16 w-full max-w-3xl" />
            <Skeleton className="h-16 w-full max-w-2xl" />
            <Skeleton className="h-6 w-full max-w-xl" />
            <div className="flex gap-4 pt-4">
                <Skeleton className="h-12 w-40 rounded-lg" />
                <Skeleton className="h-12 w-40 rounded-lg" />
            </div>
        </div>
    );
}