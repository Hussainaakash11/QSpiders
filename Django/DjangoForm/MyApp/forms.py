from django import forms
from MyApp.models import StudentModel


class StudentModelForm(forms.ModelForm):
    class Meta:
        model = StudentModel
        fields = ['name', 'subject', 'marks']


class LoginForm(forms.Form):
    name = forms.CharField(max_length=100)
    password = forms.CharField(
        widget=forms.PasswordInput()
    )