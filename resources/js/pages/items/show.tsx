import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import ConfirmDeleteDialog from '@/components/confirm-delete-dialog';
import PageHeader from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateTime } from '@/lib/date';
import { destroy, edit, index } from '@/routes/items';
import type { Item } from '@/types';

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="grid gap-1">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-sm font-medium">{value}</dd>
        </div>
    );
}

export default function ItemsShow({ item }: { item: Item }) {
    return (
        <>
            <Head title={item.name} />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <PageHeader
                    title={item.name}
                    description={`Item details for ${item.code}.`}
                    actions={
                        <>
                            <Button asChild variant="outline">
                                <Link href={edit(item.id)}>
                                    <Pencil className="size-4" />
                                    Edit
                                </Link>
                            </Button>
                            <ConfirmDeleteDialog
                                url={destroy.url(item.id)}
                                title={`Delete ${item.name}?`}
                                description="This will permanently remove the item. This action cannot be undone."
                                trigger={
                                    <Button variant="destructive">
                                        <Trash2 className="size-4" />
                                        Delete
                                    </Button>
                                }
                            />
                        </>
                    }
                />

                <Card className="max-w-3xl">
                    <CardHeader>
                        <CardTitle>Details</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <dl className="grid gap-6 sm:grid-cols-2">
                            <DetailRow label="Code" value={item.code} />
                            <DetailRow label="Name" value={item.name} />
                            <div className="grid gap-1">
                                <dt className="text-sm text-muted-foreground">
                                    Status
                                </dt>
                                <dd>
                                    <Badge
                                        variant={
                                            item.is_active
                                                ? 'default'
                                                : 'outline'
                                        }
                                    >
                                        {item.is_active ? 'Active' : 'Inactive'}
                                    </Badge>
                                </dd>
                            </div>
                            <DetailRow
                                label="Created at"
                                value={formatDateTime(item.created_at)}
                            />
                            <DetailRow
                                label="Last updated"
                                value={formatDateTime(item.updated_at)}
                            />
                        </dl>

                        <div className="grid gap-1 border-t pt-6">
                            <dt className="text-sm text-muted-foreground">
                                Description
                            </dt>
                            <dd className="text-sm whitespace-pre-line">
                                {item.description || 'No description provided.'}
                            </dd>
                        </div>
                    </CardContent>
                </Card>

                <div>
                    <Button asChild variant="outline">
                        <Link href={index()}>
                            <ArrowLeft className="size-4" />
                            Back to list
                        </Link>
                    </Button>
                </div>
            </div>
        </>
    );
}

ItemsShow.layout = {
    breadcrumbs: [
        {
            title: 'Items',
            href: index(),
        },
        {
            title: 'Item details',
            href: index(),
        },
    ],
};
