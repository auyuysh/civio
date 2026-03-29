from django.db import models
from django.contrib.auth.models import User
from locations.models import State, City

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='users_userprofile')
    state = models.ForeignKey(State, on_delete=models.SET_NULL, null=True, related_name='users_userprofiles')
    city = models.ForeignKey(City, on_delete=models.SET_NULL, null=True, blank=True, related_name='users_userprofiles')
