from django.urls import path 
from ModelApp import views 

urlpatterns = [
    
    # routes for Trainer App
    path('home/',views.home_view, name="home"),
    path('cust/',views.cust_view, name="customer"),

]