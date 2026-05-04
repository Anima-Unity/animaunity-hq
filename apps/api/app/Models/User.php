<?php

namespace App\Models;

use App\Domain\Shared\Models\User as DomainUser;

/**
 * Proxy class untuk kompatibilitas dengan Laravel default.
 * Model sebenarnya ada di App\Domain\Shared\Models\User
 */
class User extends DomainUser
{
    //
}
