from django.db import models

# Create your models here.

class StudentModel(models.Model):
    name= models.CharField(max_length=50)
    subject= models.CharField(max_length=50)
    marks= models.IntegerField()

# class LoginModel(models.Model):
#     name = models.CharField(max_length=50)
#     password = models.CharField(max_length=50)