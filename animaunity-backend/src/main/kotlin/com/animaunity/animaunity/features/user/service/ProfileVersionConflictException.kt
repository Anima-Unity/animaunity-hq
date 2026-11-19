package com.animaunity.animaunity.features.user.service

class ProfileVersionConflictException(
    message: String = "Profile has been modified by another request. Please refresh and try again."
) : RuntimeException(message)
