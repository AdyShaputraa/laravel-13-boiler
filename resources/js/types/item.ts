export type Item = {
    id: number;
    code: string;
    name: string;
    description: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export type ItemFormData = {
    code: string;
    name: string;
    description: string;
    is_active: boolean;
};
