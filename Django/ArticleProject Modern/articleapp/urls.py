from django.urls import path
from articleapp import views

urlpatterns = [
    path('',views.home_view,name='home'),
    path('form/',views.form_view,name='form'),
    path('all_articles/',views.all_articles_view,name='all_articles'),
    path('spec_article/<int:id>/',views.specific_article_view,name='spec_article'),
    path('update/<int:id>',views.update_article,name='update'),
    path('delete/<int:id>/',views.delete_article,name='delete'),
]