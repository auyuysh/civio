from django.contrib import admin
from django.contrib.auth.models import User
from locations.models import State, City
from .models import Community

admin.site.register(Community)
