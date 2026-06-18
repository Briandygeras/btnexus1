<<<<<<< HEAD
import { cn } from "@/lib/utils"

function Skeleton({
    className,
    ...props
}) {
    return (
        (<div
            className={cn("animate-pulse rounded-md bg-primary/10", className)}
            {...props} />)
    );
}

export { Skeleton }
=======
import { cn } from "@/lib/utils"

function Skeleton({
    className,
    ...props
}) {
    return (
        (<div
            className={cn("animate-pulse rounded-md bg-primary/10", className)}
            {...props} />)
    );
}

export { Skeleton }
>>>>>>> 95413e914158776ea4d4e2ee93218ed270fd9821
