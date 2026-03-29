from django.db import models
from communities.models import Community

class Group(models.Model):
    name = models.CharField(max_length=255)
    community = models.ForeignKey(Community, on_delete=models.CASCADE)
