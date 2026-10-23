<?php

use App\Models\Item;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to the login page', function () {
    $this->get(route('items.index'))->assertRedirect(route('login'));
});

test('unverified users cannot access items', function () {
    $user = User::factory()->unverified()->create();

    $this->actingAs($user)
        ->get(route('items.index'))
        ->assertRedirect(route('verification.notice'));
});

test('items index renders the paginated list', function () {
    Item::factory()->count(12)->create();

    $this->actingAs(User::factory()->create())
        ->get(route('items.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('items/index')
            ->has('items.data', 10)
            ->where('items.total', 12)
            ->where('items.per_page', 10)
            ->where('filters.search', '')
            ->where('filters.status', '')
        );
});

test('items can be searched by code or name', function () {
    Item::factory()->create(['code' => 'ITM-ALPHA', 'name' => 'Alpha widget']);
    Item::factory()->create(['code' => 'ITM-BETA', 'name' => 'Beta gadget']);

    $this->actingAs(User::factory()->create())
        ->get(route('items.index', ['search' => 'Alpha']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('items/index')
            ->has('items.data', 1)
            ->where('items.data.0.code', 'ITM-ALPHA')
            ->where('filters.search', 'Alpha')
        );
});

test('items can be filtered by status', function () {
    Item::factory()->create(['code' => 'ITM-ACTIVE', 'is_active' => true]);
    Item::factory()->inactive()->create(['code' => 'ITM-INACTIVE']);

    $this->actingAs(User::factory()->create())
        ->get(route('items.index', ['status' => 'inactive']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('items/index')
            ->has('items.data', 1)
            ->where('items.data.0.code', 'ITM-INACTIVE')
            ->where('items.data.0.is_active', false)
            ->where('filters.status', 'inactive')
        );
});

test('an invalid status filter is rejected', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('items.index', ['status' => 'archived']))
        ->assertSessionHasErrors('status');
});

test('the create page renders', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('items.create'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('items/create'));
});

test('an item can be created', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('items.store'), [
            'code' => 'ITM-0001',
            'name' => 'First item',
            'description' => 'A description',
            'is_active' => true,
        ])
        ->assertRedirect(route('items.index'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('items', [
        'code' => 'ITM-0001',
        'name' => 'First item',
        'description' => 'A description',
        'is_active' => true,
    ]);
});

test('creating an item requires code, name, and status', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('items.store'), [])
        ->assertSessionHasErrors(['code', 'name', 'is_active']);
});

test('item codes must be unique', function () {
    Item::factory()->create(['code' => 'ITM-0001']);

    $this->actingAs(User::factory()->create())
        ->post(route('items.store'), [
            'code' => 'ITM-0001',
            'name' => 'Duplicate code',
            'is_active' => true,
        ])
        ->assertSessionHasErrors('code');
});

test('an item can be updated', function () {
    $item = Item::factory()->create();

    $this->actingAs(User::factory()->create())
        ->put(route('items.update', $item), [
            'code' => 'ITM-UPDATED',
            'name' => 'Updated item',
            'description' => null,
            'is_active' => false,
        ])
        ->assertRedirect(route('items.index'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('items', [
        'id' => $item->id,
        'code' => 'ITM-UPDATED',
        'name' => 'Updated item',
        'description' => null,
        'is_active' => false,
    ]);
});

test('an item can keep its own code when updating', function () {
    $item = Item::factory()->create(['code' => 'ITM-KEEP']);

    $this->actingAs(User::factory()->create())
        ->put(route('items.update', $item), [
            'code' => 'ITM-KEEP',
            'name' => 'Renamed item',
            'description' => null,
            'is_active' => true,
        ])
        ->assertRedirect(route('items.index'))
        ->assertSessionHasNoErrors();
});

test('an item cannot use another item code when updating', function () {
    Item::factory()->create(['code' => 'ITM-TAKEN']);
    $item = Item::factory()->create(['code' => 'ITM-MINE']);

    $this->actingAs(User::factory()->create())
        ->put(route('items.update', $item), [
            'code' => 'ITM-TAKEN',
            'name' => 'Renamed item',
            'is_active' => true,
        ])
        ->assertSessionHasErrors('code');
});

test('an item can be deleted', function () {
    $item = Item::factory()->create();

    $this->actingAs(User::factory()->create())
        ->delete(route('items.destroy', $item))
        ->assertRedirect(route('items.index'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseMissing('items', ['id' => $item->id]);
});

test('the show page renders the item', function () {
    $item = Item::factory()->create();

    $this->actingAs(User::factory()->create())
        ->get(route('items.show', $item))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('items/show')
            ->where('item.id', $item->id)
            ->where('item.code', $item->code)
        );
});

test('the edit page renders the item', function () {
    $item = Item::factory()->create();

    $this->actingAs(User::factory()->create())
        ->get(route('items.edit', $item))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('items/edit')
            ->where('item.id', $item->id)
            ->where('item.code', $item->code)
        );
});

test('a missing item returns a 404 response', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('items.show', 999999))
        ->assertNotFound();
});
