from django.urls import path 
from Accounts import views 

urlpatterns = [
    
    # routes for Trainer App
    path('',views.home_view, name="home"),
    path('about/',views.about_view, name="about"),
    path('recent/',views.recent_view, name="recent"),
    path('signup/',views.signup_view, name="signup"),
    path('login/',views.login_view, name="login"),
    path('logout/',views.logout_view, name='logout')

]