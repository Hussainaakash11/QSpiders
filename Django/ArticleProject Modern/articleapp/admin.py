from django.contrib import admin
from .models import ArticleModel


@admin.register(ArticleModel)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("title", "author", "published_on")
    search_fields = ("title", "content")
    list_filter = ("published_on",)