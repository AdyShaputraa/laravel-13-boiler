import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import type { FormEvent } from 'react';
import FormField from '@/components/form-field';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { index, show, update } from '@/routes/items';
import type { Item, ItemFormData } from '@/types';

export default function ItemsEdit({ item }: { item: Item }) {
    const { data, setData, put, processing, errors } = useForm<ItemFormData>({
        code: item.code,
        name: item.name,
        description: item.description ?? '',
        is_active: item.is_active,
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        put(update(item.id).url, { preserveScroll: true });
    };

    return (
        <>
            <Head title={`Edit ${item.name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <PageHeader
                    title="Edit item"
                    description={`Update the details of ${item.code}.`}
                />

                <Card className="max-w-3xl">
                    <CardContent>
                        <form onSubmit={submit} className="grid gap-6">
                            <div className="grid gap-6 sm:grid-cols-2">
                                <FormField
                                    label="Code"
                                    htmlFor="code"
                                    error={errors.code}
                                    hint="Must be unique. Maximum 50 characters."
                                    required
                                >
                                    <Input
                                        id="code"
                                        value={data.code}
                                        onChange={(event) =>
                                            setData(
                                                'code',
                                                event.target.value.toUpperCase(),
                                            )
                                        }
                                        placeholder="ITM-0001"
                                        autoComplete="off"
                                        aria-invalid={
                                            errors.code ? true : undefined
                                        }
                                    />
                                </FormField>

                                <FormField
                                    label="Name"
                                    htmlFor="name"
                                    error={errors.name}
                                    required
                                >
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(event) =>
                                            setData('name', event.target.value)
                                        }
                                        placeholder="Item name"
                                        aria-invalid={
                                            errors.name ? true : undefined
                                        }
                                    />
                                </FormField>
                            </div>

                            <FormField
                                label="Description"
                                htmlFor="description"
                                error={errors.description}
                            >
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(event) =>
                                        setData(
                                            'description',
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Optional details about this item"
                                    rows={4}
                                />
                            </FormField>

                            <div className="grid gap-2">
                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id="is_active"
                                        checked={data.is_active}
                                        onCheckedChange={(checked) =>
                                            setData(
                                                'is_active',
                                                checked === true,
                                            )
                                        }
                                    />
                                    <Label htmlFor="is_active">
                                        Active item
                                    </Label>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Inactive items remain in the database but
                                    should not be used in new records.
                                </p>
                                {errors.is_active && (
                                    <p className="text-sm text-destructive">
                                        {errors.is_active}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <Button type="submit" disabled={processing}>
                                    {processing ? (
                                        <Spinner />
                                    ) : (
                                        <Save className="size-4" />
                                    )}
                                    {processing ? 'Saving...' : 'Save changes'}
                                </Button>
                                <Button asChild variant="outline">
                                    <Link href={show(item.id)}>
                                        <ArrowLeft className="size-4" />
                                        Back to detail
                                    </Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

ItemsEdit.layout = {
    breadcrumbs: [
        {
            title: 'Items',
            href: index(),
        },
        {
            title: 'Edit item',
            href: index(),
        },
    ],
};
