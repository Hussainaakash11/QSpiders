from django.test import TestCase
from django.urls import reverse

from articleapp.models import ArticleModel


class ArticleViewsTests(TestCase):
    def test_home_view_empty_state_has_helpful_content(self):
        response = self.client.get(reverse("home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Write Your First Article")
        self.assertContains(response, "Built for Effortless Publishing")

    def test_home_view_with_articles_shows_stats_and_recent(self):
        ArticleModel.objects.create(
            title="First Sample Story",
            author="Alice",
            content="Detailed journalism content for testing the home page.",
        )
        response = self.client.get(reverse("home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "First Sample Story")
        self.assertContains(response, "Alice")

    def test_all_articles_empty_state_and_search(self):
        empty_resp = self.client.get(reverse("all_articles"))
        self.assertEqual(empty_resp.status_code, 200)
        self.assertContains(empty_resp, "No articles published yet")

        ArticleModel.objects.create(
            title="Django UI Guide",
            author="Bob",
            content="Tips for clean templates and responsive layouts.",
        )
        ArticleModel.objects.create(
            title="Python Basics",
            author="Carol",
            content="Understanding functions and modules.",
        )

        search_resp = self.client.get(reverse("all_articles"), {"q": "Django"})
        self.assertEqual(search_resp.status_code, 200)
        self.assertContains(search_resp, "Django UI Guide")
        self.assertNotContains(search_resp, "Python Basics")

        no_match_resp = self.client.get(reverse("all_articles"), {"q": "Nonexistent"})
        self.assertEqual(no_match_resp.status_code, 200)
        self.assertContains(no_match_resp, 'No articles matched "Nonexistent"')

    def test_form_view_create_and_validation(self):
        bad_resp = self.client.post(
            reverse("form"),
            {"title": "   ", "author": "", "content": ""},
        )
        self.assertEqual(bad_resp.status_code, 200)
        self.assertContains(bad_resp, "Please fill in the article title")
        self.assertEqual(ArticleModel.objects.count(), 0)

        ok_resp = self.client.post(
            reverse("form"),
            {
                "title": "Launch Announcement",
                "author": "Editorial Team",
                "content": "We are excited to launch our updated platform.",
                "published_on": "",
            },
        )
        self.assertEqual(ok_resp.status_code, 200)
        self.assertContains(ok_resp, "has been published!")
        self.assertEqual(ArticleModel.objects.count(), 1)

    def test_specific_article_view_and_404(self):
        article = ArticleModel.objects.create(
            title="Deep Dive",
            author="Dana",
            content="Paragraph one.\n\nParagraph two.",
        )
        resp = self.client.get(reverse("spec_article", args=[article.id]))
        self.assertEqual(resp.status_code, 200)
        self.assertContains(resp, "Deep Dive")
        self.assertContains(resp, "No other articles yet")

        missing_resp = self.client.get(reverse("spec_article", args=[99999]))
        self.assertEqual(missing_resp.status_code, 404)

    def test_update_and_delete_article(self):
        article = ArticleModel.objects.create(
            title="Draft Title",
            author="Eli",
            content="Initial body text.",
        )

        get_update = self.client.get(reverse("update", args=[article.id]))
        self.assertEqual(get_update.status_code, 200)
        self.assertContains(get_update, "Save Changes")

        post_update = self.client.post(
            reverse("update", args=[article.id]),
            {
                "title": "Updated Title",
                "author": "Eli",
                "content": "Updated body text.",
                "published_on": "",
            },
        )
        self.assertEqual(post_update.status_code, 200)
        self.assertContains(post_update, "was updated successfully!")
        article.refresh_from_db()
        self.assertEqual(article.title, "Updated Title")

        get_delete = self.client.get(reverse("delete", args=[article.id]))
        self.assertEqual(get_delete.status_code, 200)
        self.assertContains(get_delete, "Delete this article?")

        post_delete = self.client.post(reverse("delete", args=[article.id]))
        self.assertRedirects(post_delete, reverse("all_articles"))
        self.assertEqual(ArticleModel.objects.count(), 0)
