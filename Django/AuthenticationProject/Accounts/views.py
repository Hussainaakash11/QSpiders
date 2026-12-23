# Django helpers for rendering templates, redirecting, and displaying feedback messages.
from django.shortcuts import render, redirect
from django.contrib import messages
from django.http import HttpResponse

# Account forms provide validation and cleaned form data for sign-up and login.
from Accounts.forms import SignUpForm, LoginForm

# Django authentication helpers verify credentials and manage the logged-in session.
from django.contrib.auth import authenticate, login, logout


# Public-facing page views.
def home_view(request):
    # Render the landing page for the application.
    return render(request,'Accounts/home.html')

def about_view(request):
    # Render information about the application.
    return render(request,'Accounts/about.html')

def recent_view(request):
    # Render the page that shows recent account or application activity.
    return render(request,'Accounts/recent.html')

def signup_view(request):
    # A blank form is used for an initial GET request.
    form = SignUpForm()
    if request.method == 'POST':
        # Bind the submitted values so Django can validate and display errors.
        form = SignUpForm(request.POST)
        if form.is_valid():
            # Delay saving until the password is converted to a secure Django hash.
            user = form.save(commit=False)
            user.set_password(form.cleaned_data['password'])
            user.save()
            messages.success(request,"Signed up successfull")
            return redirect('login')
    # Send the form to the template, including validation errors or entered values.
    context = {'form': form}
    return render(request,'Accounts/signup.html',context)

def login_view(request):
    # A blank form is used for an initial GET request.
    form = LoginForm()
    if request.method == 'POST':
        # Bind submitted credentials and validate the form fields.
        form = LoginForm(request.POST)
        if form.is_valid():
            u = form.cleaned_data['username']
            p = form.cleaned_data['password']
            # Django checks the username and password against stored credentials.
            user = authenticate(username = u, password = p)

            if user:
                # Create the authenticated session and return the user to home.
                login(request,user)
                messages.success(request,"Logged in successfully")
                return redirect('home')
            else:
                # Keep the user on the login page and show a warning for bad credentials.
                messages.warning(request,"Invalid Credentials")
    # Send the form back to the template so the user can retry login.
    context = {'form': form}
    return render(request,'Accounts/login.html',context)

def logout_view(request):
    logout(request)
    messages.success(request,"Logged Out Successfully...")
    return redirect('login')