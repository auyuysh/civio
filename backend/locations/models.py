from django.db import models
from django.contrib.auth.models import User

class State(models.Model):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name

class City(models.Model):
    name = models.CharField(max_length=255)
    state = models.ForeignKey(State, on_delete=models.CASCADE)

    def __str__(self):
        return self.name

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='locations_userprofile')
    state = models.ForeignKey(State, on_delete=models.SET_NULL, null=True, related_name='locations_userprofiles')
    city = models.ForeignKey(City, on_delete=models.SET_NULL, null=True, blank=True, related_name='locations_userprofiles')
