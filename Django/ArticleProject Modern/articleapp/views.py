import math
from django.db.models import Q
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone
from django.utils.dateparse import parse_datetime

from articleapp.models import ArticleModel


def _enrich_article(article):
    """Attach computed word count and estimated reading time in minutes."""
    words = len((article.content or "").split())
    article.word_count = words
    article.read_time = max(1, math.ceil(words / 200)) if words else 1
    return article


def _parse_published_on(raw_value):
    """Parse an HTML datetime-local value into a timezone-aware datetime."""
    if not raw_value:
        return None
    parsed = parse_datetime(raw_value.strip())
    if parsed is None:
        return None
    if timezone.is_naive(parsed):
        return timezone.make_aware(parsed, timezone.get_current_timezone())
    return parsed


def home_view(request):
    recent_qs = ArticleModel.objects.order_by("-published_on", "-id")[:3]
    recent_articles = [_enrich_article(article) for article in recent_qs]
    context = {
        "recent_articles": recent_articles,
        "total_articles": ArticleModel.objects.count(),
        "total_authors": ArticleModel.objects.values("author").distinct().count(),
        "latest_article": recent_articles[0] if recent_articles else None,
        "active_page": "home",
    }
    return render(request, "articleapp/home.html", context)


def form_view(request):
    context = {
        "submited": False,
        "active_page": "form",
        "default_published_on": timezone.localtime().strftime("%Y-%m-%dT%H:%M"),
    }
    if request.method == "POST":
        title = (request.POST.get("title") or "").strip()
        author = (request.POST.get("author") or "").strip()
        content = (request.POST.get("content") or "").strip()
        raw_date = (request.POST.get("published_on") or "").strip()

        if not title or not author or not content:
            context.update(
                {
                    "error": "Please fill in the article title, author name, and content before publishing.",
                    "form_data": {
                        "title": title,
                        "author": author,
                        "content": content,
                        "published_on": raw_date,
                    },
                }
            )
            return render(request, "articleapp/form.html", context)

        article = ArticleModel.objects.create(
            title=title,
            author=author,
            content=content,
        )
        parsed_date = _parse_published_on(raw_date)
        if parsed_date is not None:
            article.published_on = parsed_date
            article.save(update_fields=["published_on"])

        context.update(
            {
                "submited": True,
                "created_article": _enrich_article(article),
            }
        )
    return render(request, "articleapp/form.html", context)


def all_articles_view(request):
    search_query = (request.GET.get("q") or "").strip()
    sort_by = request.GET.get("sort", "newest")

    queryset = ArticleModel.objects.all()
    if search_query:
        queryset = queryset.filter(
            Q(title__icontains=search_query)
            | Q(author__icontains=search_query)
            | Q(content__icontains=search_query)
        )

    if sort_by == "oldest":
        queryset = queryset.order_by("published_on", "id")
    elif sort_by == "title":
        queryset = queryset.order_by("title", "id")
    else:
        sort_by = "newest"
        queryset = queryset.order_by("-published_on", "-id")

    articles = [_enrich_article(article) for article in queryset]
    context = {
        "articles": articles,
        "total_count": ArticleModel.objects.count(),
        "filtered_count": len(articles),
        "search_query": search_query,
        "sort_by": sort_by,
        "active_page": "articles",
    }
    return render(request, "articleapp/articles.html", context)


def specific_article_view(request, id):
    article = _enrich_article(get_object_or_404(ArticleModel, id=id))
    related_qs = ArticleModel.objects.exclude(id=id).order_by("-published_on", "-id")[:2]
    related_articles = [_enrich_article(item) for item in related_qs]
    context = {
        "article": article,
        "related_articles": related_articles,
        "active_page": "articles",
    }
    return render(request, "articleapp/spec_article.html", context)


def update_article(request, id):
    article = get_object_or_404(ArticleModel, id=id)
    context = {
        "article": article,
        "submited": False,
        "active_page": "articles",
    }

    if request.method == "POST":
        title = (request.POST.get("title") or "").strip()
        author = (request.POST.get("author") or "").strip()
        content = (request.POST.get("content") or "").strip()
        raw_date = (request.POST.get("published_on") or "").strip()

        if not title or not author or not content:
            article.title = title
            article.author = author
            article.content = content
            context.update(
                {
                    "error": "Title, author, and content cannot be empty.",
                    "raw_published_on": raw_date,
                }
            )
            return render(request, "articleapp/update.html", context)

        article.title = title
        article.author = author
        article.content = content
        parsed_date = _parse_published_on(raw_date)
        if parsed_date is not None:
            article.published_on = parsed_date
        article.save()
        context.update(
            {
                "article": _enrich_article(article),
                "submited": True,
            }
        )
    return render(request, "articleapp/update.html", context)


def delete_article(request, id):
    article = _enrich_article(get_object_or_404(ArticleModel, id=id))
    context = {
        "article": article,
        "active_page": "articles",
    }

    if request.method == "POST":
        article.delete()
        return redirect("all_articles")
    return render(request, "articleapp/del_article.html", context)
