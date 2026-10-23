import { Head, Link, router } from '@inertiajs/react';
import { Eye, PackageOpen, Pencil, Plus, Trash2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import ConfirmDeleteDialog from '@/components/confirm-delete-dialog';
import DataTable, { type DataTableColumn } from '@/components/data-table';
import DataToolbar from '@/components/data-toolbar';
import EmptyState from '@/components/empty-state';
import PageHeader from '@/components/page-header';
import Pagination from '@/components/pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatDate } from '@/lib/date';
import { create, destroy, edit, index, show } from '@/routes/items';
import type { Item, Paginated } from '@/types';

type Props = {
    items: Paginated<Item>;
    filters: {
        search: string;
        status: string;
    };
};

const columns: DataTableColumn<Item>[] = [
    {
        key: 'code',
        header: 'Code',
        cell: (item) => (
            <span className="font-mono text-xs font-medium">{item.code}</span>
        ),
    },
    {
        key: 'name',
        header: 'Name',
        cell: (item) => <span className="font-medium">{item.name}</span>,
    },
    {
        key: 'status',
        header: 'Status',
        cell: (item) => (
            <Badge variant={item.is_active ? 'default' : 'outline'}>
                {item.is_active ? 'Active' : 'Inactive'}
            </Badge>
        ),
    },
    {
        key: 'updated_at',
        header: 'Updated',
        cell: (item) => (
            <span className="text-muted-foreground">
                {formatDate(item.updated_at)}
            </span>
        ),
    },
    {
        key: 'actions',
        header: 'Actions',
        headerClassName: 'text-right',
        className: 'text-right',
        cell: (item) => (
            <div className="flex items-center justify-end gap-1">
                <Button asChild variant="ghost" size="icon">
                    <Link
                        href={show(item.id)}
                        aria-label={`View ${item.name}`}
                        title={`View ${item.name}`}
                    >
                        <Eye className="size-4" />
                    </Link>
                </Button>
                <Button asChild variant="ghost" size="icon">
                    <Link
                        href={edit(item.id)}
                        aria-label={`Edit ${item.name}`}
                        title={`Edit ${item.name}`}
                    >
                        <Pencil className="size-4" />
                    </Link>
                </Button>
                <ConfirmDeleteDialog
                    url={destroy.url(item.id)}
                    title={`Delete ${item.name}?`}
                    description="This will permanently remove the item. This action cannot be undone."
                    trigger={
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Delete ${item.name}`}
                            title={`Delete ${item.name}`}
                        >
                            <Trash2 className="size-4 text-destructive" />
                        </Button>
                    }
                />
            </div>
        ),
    },
];

export default function ItemsIndex({ items, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status || 'all');

    const hasFilters = filters.search !== '' || filters.status !== '';

    const submitFilters = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        router.get(
            index().url,
            {
                search,
                status: status === 'all' ? '' : status,
            },
            {
                preserveScroll: true,
                preserveState: true,
                replace: true,
            },
        );
    };

    const resetFilters = () => {
        setSearch('');
        setStatus('all');

        router.get(
            index().url,
            {},
            {
                preserveScroll: true,
                preserveState: true,
                replace: true,
            },
        );
    };

    return (
        <>
            <Head title="Items" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <PageHeader
                    title="Items"
                    description="Manage the reference master data used across the application."
                    actions={
                        <Button asChild>
                            <Link href={create()}>
                                <Plus className="size-4" />
                                New item
                            </Link>
                        </Button>
                    }
                />

                <Card className="gap-0 overflow-hidden py-0">
                    <DataToolbar>
                        <form
                            onSubmit={submitFilters}
                            className="flex flex-col gap-3 sm:flex-row sm:items-end"
                        >
                            <div className="grid w-full gap-2 sm:max-w-sm">
                                <Label htmlFor="search">Search</Label>
                                <Input
                                    id="search"
                                    name="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Search by code or name"
                                />
                            </div>

                            <div className="grid w-full gap-2 sm:w-44">
                                <Label htmlFor="status">Status</Label>
                                <Select
                                    value={status}
                                    onValueChange={setStatus}
                                >
                                    <SelectTrigger
                                        id="status"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="All statuses" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">
                                            All statuses
                                        </SelectItem>
                                        <SelectItem value="active">
                                            Active
                                        </SelectItem>
                                        <SelectItem value="inactive">
                                            Inactive
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button type="submit">Apply</Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={resetFilters}
                                >
                                    Reset
                                </Button>
                            </div>
                        </form>
                    </DataToolbar>

                    {items.data.length > 0 ? (
                        <DataTable
                            columns={columns}
                            rows={items.data}
                            getRowKey={(item) => item.id}
                        />
                    ) : (
                        <EmptyState
                            icon={PackageOpen}
                            title={
                                hasFilters
                                    ? 'No items match your filters'
                                    : 'No items yet'
                            }
                            description={
                                hasFilters
                                    ? 'Try a different search term or status.'
                                    : 'Create your first item to start building your master data.'
                            }
                            action={
                                hasFilters ? (
                                    <Button
                                        variant="outline"
                                        onClick={resetFilters}
                                    >
                                        Clear filters
                                    </Button>
                                ) : (
                                    <Button asChild>
                                        <Link href={create()}>
                                            <Plus className="size-4" />
                                            New item
                                        </Link>
                                    </Button>
                                )
                            }
                        />
                    )}

                    {items.total > 0 && (
                        <div className="border-t p-4">
                            <Pagination
                                links={items.links}
                                from={items.from}
                                to={items.to}
                                total={items.total}
                            />
                        </div>
                    )}
                </Card>
            </div>
        </>
    );
}

ItemsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Items',
            href: index(),
        },
    ],
};
