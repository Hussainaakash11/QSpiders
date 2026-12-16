from django.shortcuts import render,redirect
from articleapp.models import ArticleModel
# Create your views here.

def home_view(request):
    return render(request,'articleapp/home.html')

def form_view(request):
    context = {'submited':False}
    if request.method == 'POST':

        # Fetchong the data from the POST request
        title = request.POST.get('title')
        author = request.POST.get('author')
        content = request.POST.get('content')
        date = request.POST.get('published_on')

        # Saving the data into the DB
        ArticleModel.objects.create(title = title,author=author,content = content,published_on = date)

        context = {'submited':True}
    return render(request,'articleapp/form.html',context)

def all_articles_view(request):
    articles = ArticleModel.objects.all()
    context = {'articles':articles}
    return render(request,'articleapp/articles.html',context)

def specific_article_view(request,id):
    article = ArticleModel.objects.get(id=id)
    context = {'article':article}
    return render(request,'articleapp/spec_article.html',context)

def update_article(request,id):
    article = ArticleModel.objects.get(id=id)
    context = {'article':article}

    if request.method == 'POST':
            article.title = request.POST.get('title')
            article.author = request.POST.get('author')
            article.content = request.POST.get('content')
            article.published_on = request.POST.get('published_on')
            article.save()
            context = {'submited':True}
    return render(request,'articleapp/update.html',context)

def delete_article(request,id):
    article = ArticleModel.objects.get(id=id)
    context = {'article':article}

    if request.method == 'POST':
        article.delete()
        return redirect('all_articles')
    return render(request,'articleapp/del_article.html',context)