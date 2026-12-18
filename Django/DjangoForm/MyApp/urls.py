from django.urls import path
from MyApp import views

urlpatterns = [
    path('form/',views.form_view),
    path('login/',views.login_view)
]
