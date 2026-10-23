import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PaginationLink } from '@/types';

function formatLabel(label: string): string {
    return label
        .replace('&laquo;', '')
        .replace('&raquo;', '')
        .replace('&lsaquo;', '')
        .replace('&rsaquo;', '')
        .trim();
}

function PaginationContent({ link }: { link: PaginationLink }) {
    if (link.label.includes('Previous')) {
        return (
            <>
                <ChevronLeft className="size-4" />
                <span className="sr-only">Previous</span>
            </>
        );
    }

    if (link.label.includes('Next')) {
        return (
            <>
                <span className="sr-only">Next</span>
                <ChevronRight className="size-4" />
            </>
        );
    }

    return <span>{formatLabel(link.label)}</span>;
}

export default function Pagination({
    links,
    from,
    to,
    total,
    itemLabel = 'items',
}: {
    links: PaginationLink[];
    from: number | null;
    to: number | null;
    total: number;
    itemLabel?: string;
}) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
                {total === 0
                    ? 'No results'
                    : `Showing ${from ?? 0} to ${to ?? 0} of ${total} ${itemLabel}`}
            </p>
            <nav
                aria-label="Pagination"
                className="flex flex-wrap items-center gap-1"
            >
                {links.map((link, index) =>
                    link.url === null ? (
                        <Button
                            key={`${link.label}-${index}`}
                            variant="outline"
                            size="sm"
                            disabled
                        >
                            <PaginationContent link={link} />
                        </Button>
                    ) : (
                        <Button
                            key={`${link.label}-${index}`}
                            variant={link.active ? 'default' : 'outline'}
                            size="sm"
                            asChild
                        >
                            <Link
                                href={link.url}
                                preserveScroll
                                aria-current={link.active ? 'page' : undefined}
                            >
                                <PaginationContent link={link} />
                            </Link>
                        </Button>
                    ),
                )}
            </nav>
        </div>
    );
}
