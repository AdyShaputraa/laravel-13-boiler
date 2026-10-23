<?php

namespace App\Http\Requests\Items;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ItemIndexRequest extends FormRequest
{
    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'in:active,inactive'],
        ];
    }

    public function searchTerm(): string
    {
        $search = $this->validated('search');

        return is_string($search) ? trim($search) : '';
    }

    public function statusFilter(): ?string
    {
        $status = $this->validated('status');

        return $status === 'active' || $status === 'inactive' ? $status : null;
    }
}
