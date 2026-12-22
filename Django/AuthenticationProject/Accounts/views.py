from django.shortcuts import render
from django.http import HttpResponse
from Accounts.forms import SignUpForm,LoginForm
 

# Create your views here.
def home_view(request):
    return render(request,'Accounts/home.html')

def about_view(request):
    return render(request,'Accounts/about.html')

def recent_view(request):
    return render(request,'Accounts/recent.html')

def signup_view(request):
    form = SignUpForm()
    context = {'form': form}
    return render(request,'Accounts/signup.html',context)

def login_view(request):
    form = LoginForm()
    context = {'form': form}
    return render(request,'Accounts/login.html',context)