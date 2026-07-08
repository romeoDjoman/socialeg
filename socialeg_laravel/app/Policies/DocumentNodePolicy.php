<?php

namespace App\Policies;

use App\Models\User;
use App\Models\DocumentNode;
use Illuminate\Auth\Access\HandlesAuthorization;

class DocumentNodePolicy
{
    use HandlesAuthorization;

    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->can('view_any_document::node');
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, DocumentNode $documentNode): bool
    {
        return $user->can('view_document::node');
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->can('create_document::node');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, DocumentNode $documentNode): bool
    {
        return $user->can('update_document::node');
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, DocumentNode $documentNode): bool
    {
        return $user->can('delete_document::node');
    }

    /**
     * Determine whether the user can bulk delete.
     */
    public function deleteAny(User $user): bool
    {
        return $user->can('delete_any_document::node');
    }

    /**
     * Determine whether the user can permanently delete.
     */
    public function forceDelete(User $user, DocumentNode $documentNode): bool
    {
        return $user->can('force_delete_document::node');
    }

    /**
     * Determine whether the user can permanently bulk delete.
     */
    public function forceDeleteAny(User $user): bool
    {
        return $user->can('force_delete_any_document::node');
    }

    /**
     * Determine whether the user can restore.
     */
    public function restore(User $user, DocumentNode $documentNode): bool
    {
        return $user->can('restore_document::node');
    }

    /**
     * Determine whether the user can bulk restore.
     */
    public function restoreAny(User $user): bool
    {
        return $user->can('restore_any_document::node');
    }

    /**
     * Determine whether the user can replicate.
     */
    public function replicate(User $user, DocumentNode $documentNode): bool
    {
        return $user->can('replicate_document::node');
    }

    /**
     * Determine whether the user can reorder.
     */
    public function reorder(User $user): bool
    {
        return $user->can('reorder_document::node');
    }
}
