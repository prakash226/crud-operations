from django.db import models
from django.utils import timezone
from datetime import timedelta

# Create your models here.


class SessionToken(models.Model):
    user_id = models.CharField(max_length=100)
    token = models.CharField(max_length=255, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()

    def is_expired(self):
        return timezone.now() > self.expired_at
