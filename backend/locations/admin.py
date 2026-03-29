from django.contrib import admin
from django.contrib.auth.models import User
from locations.models import State, City, UserProfile

admin.site.register(UserProfile)
admin.site.register(State)
admin.site.register(City)
