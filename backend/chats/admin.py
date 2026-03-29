from django.contrib import admin
from django.contrib.auth.models import User
from groups.models import Group
from .models import Message

admin.site.register(Message)
