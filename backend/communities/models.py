from django.db import models
from django.contrib.auth.models import User
from locations.models import State, City

class Community(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()

    state = models.ForeignKey(State, on_delete=models.CASCADE)
    city = models.ForeignKey(City, on_delete=models.CASCADE, null=True, blank=True)

    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
