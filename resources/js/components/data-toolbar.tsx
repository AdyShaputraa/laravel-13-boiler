import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function DataToolbar({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return <div className={cn('border-b p-4', className)}>{children}</div>;
}
