from django.contrib import admin

# Register your models here.
from MyApp.models import StudentModel
admin.site.register(StudentModel)