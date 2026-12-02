from django.shortcuts import render
from django.http import HttpResponse

from ModelApp.models import CustomerModel 

# Create your views here.
def home_view(request):
    return render(request,'ModelApp/home.html')

def cust_view(request):
    customer = CustomerModel.objects.all()
    context = {'customer': customer}
    return render(request,'ModelApp/customer.html',context)