
from django.shortcuts import render
from MyApp.forms import LoginForm, StudentModelForm


def form_view(request):
    form = StudentModelForm()
    context = {'form': form}
    return render(request, 'form.html', context)


def login_view(request):
    if request.method == 'POST':
        form = LoginForm(request.POST)

        if form.is_valid():
            name = form.cleaned_data['name']
            password = form.cleaned_data['password']

            print(name, password)

    else:
        form = LoginForm()

    context = {'form': form}
    return render(request, 'login.html', context)
