<?php

namespace App\Concerns;

use App\Models\Item;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;

trait ItemValidationRules
{
    /**
     * @return array<string, array<int, ValidationRule|array<mixed>|string>>
     */
    protected function itemRules(?Item $item = null): array
    {
        return [
            'code' => [
                'required',
                'string',
                'max:50',
                $item === null
                    ? Rule::unique(Item::class)
                    : Rule::unique(Item::class)->ignore($item),
            ],
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'is_active' => ['required', 'boolean'],
        ];
    }
}
