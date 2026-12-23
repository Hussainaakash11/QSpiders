from django.shortcuts import render,redirect
from django.contrib import messages
from django.http import HttpResponse
from Accounts.forms import SignUpForm,LoginForm
from django.contrib.auth  import authenticate,login,logout
 

# Create your views here.
def home_view(request):
    return render(request,'Accounts/home.html')

def about_view(request):
    return render(request,'Accounts/about.html')

def recent_view(request):
    return render(request,'Accounts/recent.html')

def signup_view(request):
    form = SignUpForm()
    if request.method == 'POST':
        form = SignUpForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            # Make the password hashable which set_password does
            user.set_password(form.cleaned_data['password']) 
            user.save()
            messages.success(request,"Signed up successfull")
            return redirect('login')
    context = {'form': form}
    return render(request,'Accounts/signup.html',context)

def login_view(request):
    form = LoginForm()
    if request.method == 'POST':
        form = LoginForm(request.POST)
        if form.is_valid():
            u = form.cleaned_data['username']
            p = form.cleaned_data['password']
            user = authenticate(username = u, password = p)

            if user:
                login(request,user)
                messages.success(request,"Logged in successfully")
                return redirect('home')
            else:
                messages.warning(request,"Invalid Credentials")
    context = {'form': form}
    return render(request,'Accounts/login.html',context)