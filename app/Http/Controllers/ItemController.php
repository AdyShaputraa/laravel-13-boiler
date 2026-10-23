<?php

namespace App\Http\Controllers;

use App\Http\Requests\Items\ItemIndexRequest;
use App\Http\Requests\Items\StoreItemRequest;
use App\Http\Requests\Items\UpdateItemRequest;
use App\Models\Item;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ItemController extends Controller
{
    public function index(ItemIndexRequest $request): Response
    {
        $search = $request->searchTerm();
        $status = $request->statusFilter();

        $items = Item::query()
            ->when($search !== '', function (Builder $query) use ($search): void {
                $query->where(function (Builder $query) use ($search): void {
                    $query->where('code', 'like', "%{$search}%")
                        ->orWhere('name', 'like', "%{$search}%");
                });
            })
            ->when($status === 'active', fn (Builder $query) => $query->where('is_active', true))
            ->when($status === 'inactive', fn (Builder $query) => $query->where('is_active', false))
            ->latest('id')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('items/index', [
            'items' => $items,
            'filters' => [
                'search' => $search,
                'status' => $status ?? '',
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('items/create');
    }

    public function store(StoreItemRequest $request): RedirectResponse
    {
        Item::create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Item created.')]);

        return to_route('items.index');
    }

    public function show(Item $item): Response
    {
        return Inertia::render('items/show', [
            'item' => $item,
        ]);
    }

    public function edit(Item $item): Response
    {
        return Inertia::render('items/edit', [
            'item' => $item,
        ]);
    }

    public function update(UpdateItemRequest $request, Item $item): RedirectResponse
    {
        $item->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Item updated.')]);

        return to_route('items.index');
    }

    public function destroy(Item $item): RedirectResponse
    {
        $item->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Item deleted.')]);

        return to_route('items.index');
    }
}
